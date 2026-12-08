"""Code-enforced policy guardrails for cost lock, track isolation, and public safety."""
from __future__ import annotations

import os
import re
from typing import Any

from .models import PolicyResult, PolicyViolation, Severity

EXTERNAL_STT_PATTERNS: tuple[tuple[str, re.Pattern[str]], ...] = (
    ("Google Speech STT API", re.compile(r"speech\.googleapis\.com", re.IGNORECASE)),
    ("OpenAI Audio Transcriptions API", re.compile(r"api\.openai\.com/v1/audio/transcriptions", re.IGNORECASE)),
    ("OpenAI Whisper API model", re.compile(r"""["']model["']\s*:\s*["']whisper-1["']""", re.IGNORECASE)),
)

FORBIDDEN_EXTERNAL_PATTERNS: tuple[tuple[str, re.Pattern[str]], ...] = (
    ("Tracking query ?lang=en", re.compile(r"\?lang=en\b", re.IGNORECASE)),
    ("Unverified retailer yesstyle.com", re.compile(r"yesstyle\.com", re.IGNORECASE)),
    ("Olive Young /if/rd redirect", re.compile(r"/if/rd\b", re.IGNORECASE)),
    ("Placeholder buyUrl #", re.compile(r'"buyUrl"\s*:\s*"#"')),
)

SECRET_PATTERNS: tuple[tuple[str, re.Pattern[str]], ...] = (
    ("Slack Bot/User Token", re.compile(r"\bxox[bp]-[0-9A-Za-z-]{10,}\b")),
    ("Google API Key", re.compile(r"\bAIza[0-9A-Za-z_-]{20,}\b")),
    ("OpenAI/Stripe Secret Key", re.compile(r"\bsk-(?:proj-)?[0-9A-Za-z_-]{20,}\b")),
    ("GitHub Personal Token", re.compile(r"\bghp_[0-9A-Za-z]{20,}\b")),
    ("Telegram Bot Token", re.compile(r"\b\d{7,12}:AA[0-9A-Za-z_-]{25,}\b")),
)


class PolicyGuard:
    """Enforces SoloHarness non-negotiable governance rules in code."""

    def __init__(self, config: dict[str, Any]):
        self.config = config
        self.private_block_keywords = [
            str(k).strip() for k in config.get("private_block_keywords", []) if str(k).strip()
        ]
        self.track_a_keywords = [
            str(k).strip() for k in config.get("track_a_keywords", []) if str(k).strip()
        ]
        self.track_b_keywords = [
            str(k).strip() for k in config.get("track_b_keywords", []) if str(k).strip()
        ]
        self.blocked_names = [
            str(k).strip() for k in config.get("blocked_names", []) if str(k).strip()
        ]

    @staticmethod
    def _find_keyword(text: str, keywords: list[str]) -> str | None:
        if not text:
            return None
        lowered = text.lower()
        for kw in keywords:
            if kw.lower() in lowered:
                return kw
        return None

    def check_cost_lock(
        self,
        env: dict[str, str] | None = None,
        text: str = "",
        allow_paid: bool = False,
    ) -> list[PolicyViolation]:
        """Block paid cloud billing flags and external STT API calls."""
        violations: list[PolicyViolation] = []
        active_env = env if env is not None else os.environ
        billing_flag = str(active_env.get("ENABLE_GOOGLE_CLOUD_BILLING", "")).strip().lower()
        if not allow_paid and billing_flag in {"true", "1", "yes"}:
            violations.append(
                PolicyViolation(
                    rule_id="COST_LOCK_BILLING_ENABLED",
                    severity=Severity.CRITICAL.value,
                    message="ENABLE_GOOGLE_CLOUD_BILLING=true is blocked without explicit approval.",
                    matched=f"ENABLE_GOOGLE_CLOUD_BILLING={billing_flag}",
                )
            )
        for label, pattern in EXTERNAL_STT_PATTERNS:
            match = pattern.search(text or "")
            if match:
                violations.append(
                    PolicyViolation(
                        rule_id="EXTERNAL_STT_FORBIDDEN",
                        severity=Severity.CRITICAL.value,
                        message=f"External STT API usage is permanently forbidden: {label}.",
                        matched=match.group(0),
                    )
                )
        return violations

    def check_track_isolation(self, division: str, text: str) -> list[PolicyViolation]:
        """Enforce strict physical separation between Track A, Track B, and public content."""
        violations: list[PolicyViolation] = []
        if not text:
            return violations

        div = (division or "").strip().lower()
        if div == "div4_quantum":
            hit = self._find_keyword(text, self.track_b_keywords)
            if hit:
                violations.append(
                    PolicyViolation(
                        rule_id="TRACK_CROSS_CONTAMINATION",
                        severity=Severity.CRITICAL.value,
                        message="Track B (AIDC) keyword detected inside Track A (센컴·퀀텀) payload.",
                        matched=hit,
                    )
                )
        elif div == "div4_aidc":
            hit = self._find_keyword(text, self.track_a_keywords)
            if hit:
                violations.append(
                    PolicyViolation(
                        rule_id="TRACK_CROSS_CONTAMINATION",
                        severity=Severity.CRITICAL.value,
                        message="Track A (센컴·퀀텀) keyword detected inside Track B (AIDC) payload.",
                        matched=hit,
                    )
                )
        elif div in {"public", "external_content", "div2_media", "div3_marketing"}:
            hit = self._find_keyword(text, self.private_block_keywords)
            if hit:
                violations.append(
                    PolicyViolation(
                        rule_id="PRIVATE_TRACK_LEAK",
                        severity=Severity.CRITICAL.value,
                        message="Private Track A/B keyword cannot enter media or public channels.",
                        matched=hit,
                    )
                )
        return violations

    def check_external_content(self, text: str, channel: str = "") -> list[PolicyViolation]:
        """Validate outbound public/channel copy for blocked names and forbidden URLs."""
        violations: list[PolicyViolation] = []
        if not text:
            return violations

        ch = (channel or "").strip().lower()
        if ch in {"jinaworld", "public"} and self.blocked_names:
            hit = self._find_keyword(text, self.blocked_names)
            if hit:
                violations.append(
                    PolicyViolation(
                        rule_id="BLOCKED_PERSONAL_NAME",
                        severity=Severity.CRITICAL.value,
                        message="Protected personal name detected in external/channel text.",
                        matched="[REDACTED_NAME]",
                    )
                )

        for label, pattern in FORBIDDEN_EXTERNAL_PATTERNS:
            match = pattern.search(text)
            if match:
                violations.append(
                    PolicyViolation(
                        rule_id="FORBIDDEN_EXTERNAL_PATTERN",
                        severity=Severity.ERROR.value,
                        message=f"Forbidden outbound pattern detected: {label}.",
                        matched=match.group(0),
                    )
                )
        return violations

    def check_secrets(self, text: str) -> list[PolicyViolation]:
        """Detect common API/bot secret tokens before logging or publishing."""
        violations: list[PolicyViolation] = []
        if not text:
            return violations
        for label, pattern in SECRET_PATTERNS:
            if pattern.search(text):
                violations.append(
                    PolicyViolation(
                        rule_id="SECRET_EXPOSURE",
                        severity=Severity.CRITICAL.value,
                        message=f"Potential credential detected ({label}).",
                        matched="[REDACTED_SECRET]",
                    )
                )
        return violations

    def evaluate(
        self,
        division: str,
        text: str = "",
        channel: str = "",
        env: dict[str, str] | None = None,
        allow_paid: bool = False,
    ) -> PolicyResult:
        """Run all relevant guardrails for a job or content payload."""
        violations: list[PolicyViolation] = []
        violations.extend(self.check_cost_lock(env=env, text=text, allow_paid=allow_paid))
        violations.extend(self.check_track_isolation(division=division, text=text))
        if channel or (division or "").strip().lower() in {"public", "external_content", "div2_media", "div3_marketing", "div1_commerce"}:
            violations.extend(self.check_external_content(text=text, channel=channel))
        violations.extend(self.check_secrets(text=text))
        return PolicyResult(allowed=len(violations) == 0, violations=violations)

    def assert_public_safe(self, serialized_json: str) -> PolicyResult:
        """Final post-serialization gate before writing any public snapshot file."""
        violations: list[PolicyViolation] = []
        violations.extend(self.check_secrets(serialized_json))
        hit_kw = self._find_keyword(serialized_json, self.private_block_keywords)
        if hit_kw:
            violations.append(
                PolicyViolation(
                    rule_id="PUBLIC_SNAPSHOT_PRIVATE_KEYWORD",
                    severity=Severity.CRITICAL.value,
                    message="Private keyword blocked from entering public snapshot.",
                    matched=hit_kw,
                )
            )
        if self.blocked_names:
            hit_name = self._find_keyword(serialized_json, self.blocked_names)
            if hit_name:
                violations.append(
                    PolicyViolation(
                        rule_id="PUBLIC_SNAPSHOT_BLOCKED_NAME",
                        severity=Severity.CRITICAL.value,
                        message="Protected personal name blocked from entering public snapshot.",
                        matched="[REDACTED_NAME]",
                    )
                )
        if "trycloudflare.com" in serialized_json.lower():
            violations.append(
                PolicyViolation(
                    rule_id="PUBLIC_SNAPSHOT_TUNNEL_URL",
                    severity=Severity.CRITICAL.value,
                    message="Local tunnel URL blocked from entering public snapshot.",
                    matched="[REDACTED_TUNNEL_URL]",
                )
            )
        return PolicyResult(allowed=len(violations) == 0, violations=violations)
