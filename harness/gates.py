"""Unified verification gates wrapping existing Zero-Cost workspace checks."""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from .models import GateCheckResult, RunStatus
from .policy_guard import PolicyGuard


def _now_ms() -> int:
    return int(time.monotonic() * 1000)


class GateRegistry:
    """Executes standardized verification gates across Showrooms, YouTube, and Reels."""

    def __init__(self, root_dir: Path, policy_guard: PolicyGuard):
        self.root_dir = Path(root_dir)
        self.policy_guard = policy_guard

    def available_gates(self) -> list[str]:
        return [
            "showrooms_integrity",
            "showrooms_live_qa",
            "youtube_health",
            "reels_preflight",
            "cellhana_health",
        ]

    def run_gate(self, gate_id: str, target: str | None = None, **kwargs: Any) -> GateCheckResult:
        handlers = {
            "showrooms_integrity": self._gate_showrooms_integrity,
            "showrooms_live_qa": self._gate_showrooms_live_qa,
            "youtube_health": self._gate_youtube_health,
            "reels_preflight": self._gate_reels_preflight,
            "cellhana_health": self._gate_cellhana_health,
        }
        handler = handlers.get(gate_id)
        if handler is None:
            return GateCheckResult(
                gate_id=gate_id,
                passed=False,
                status=RunStatus.FAIL.value,
                summary=f"Unknown gate: {gate_id}",
                issues=[f"Gate '{gate_id}' is not registered."],
                duration_ms=0,
            )
        return handler(target=target, **kwargs)

    def _gate_showrooms_integrity(self, target: str | None = None, **_: Any) -> GateCheckResult:
        t0 = _now_ms()
        script = self.root_dir / "scripts" / "verify_showrooms_integrity.mjs"
        if not script.exists():
            return GateCheckResult(
                gate_id="showrooms_integrity",
                passed=False,
                status=RunStatus.FAIL.value,
                summary="verify_showrooms_integrity.mjs not found",
                issues=[f"Missing script: {script.name}"],
                duration_ms=_now_ms() - t0,
            )
        node_bin = shutil.which("node") or "node"
        try:
            proc = subprocess.run(
                [node_bin, str(script)],
                cwd=self.root_dir,
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=60,
            )
        except Exception as exc:
            return GateCheckResult(
                gate_id="showrooms_integrity",
                passed=False,
                status=RunStatus.FAIL.value,
                summary=f"Showroom integrity check error: {exc}",
                issues=[str(exc)],
                duration_ms=_now_ms() - t0,
            )

        out = (proc.stdout or "").strip()
        err = (proc.stderr or "").strip()
        lines = [ln.strip() for ln in (out + "\n" + err).splitlines() if ln.strip()]
        summary = lines[-1] if lines else f"exit={proc.returncode}"
        passed = proc.returncode == 0
        metrics: dict[str, Any] = {"exit_code": proc.returncode}
        sku_match = re.search(r"BeautyHelper\s+(\d+)\s+SKUs", out)
        if sku_match:
            metrics["beautyhelper_skus"] = int(sku_match.group(1))
        return GateCheckResult(
            gate_id="showrooms_integrity",
            passed=passed,
            status=RunStatus.PASS.value if passed else RunStatus.FAIL.value,
            summary=summary,
            metrics=metrics,
            issues=[] if passed else lines[:10],
            duration_ms=_now_ms() - t0,
        )

    def _gate_showrooms_live_qa(
        self, target: str | None = None, run_fresh: bool = False, **_: Any
    ) -> GateCheckResult:
        t0 = _now_ms()
        if run_fresh:
            qa_script = self.root_dir / "scripts" / "auto_web_design_dev_qa.py"
            if qa_script.exists():
                try:
                    subprocess.run(
                        [sys.executable, str(qa_script), "--no-notify"],
                        cwd=self.root_dir,
                        capture_output=True,
                        text=True,
                        encoding="utf-8",
                        errors="replace",
                        timeout=120,
                    )
                except Exception as exc:
                    return GateCheckResult(
                        gate_id="showrooms_live_qa",
                        passed=False,
                        status=RunStatus.FAIL.value,
                        summary=f"Fresh live QA execution failed: {exc}",
                        issues=[str(exc)],
                        duration_ms=_now_ms() - t0,
                    )

        report_path = Path(target) if target else (self.root_dir / "data" / "web_design_dev_qa_report.json")
        if not report_path.exists():
            return GateCheckResult(
                gate_id="showrooms_live_qa",
                passed=True,
                status=RunStatus.WARN.value,
                summary="Live QA report not found yet (run with --fresh or scheduled QA).",
                metrics={"report_present": False},
                issues=["Missing data/web_design_dev_qa_report.json"],
                duration_ms=_now_ms() - t0,
            )

        try:
            data = json.loads(report_path.read_text(encoding="utf-8"))
        except Exception as exc:
            return GateCheckResult(
                gate_id="showrooms_live_qa",
                passed=False,
                status=RunStatus.FAIL.value,
                summary=f"Failed to parse live QA report: {exc}",
                issues=[str(exc)],
                duration_ms=_now_ms() - t0,
            )

        summary_obj = data.get("summary", {}) if isinstance(data, dict) else {}
        sites_total = int(summary_obj.get("sites_total", len(data.get("sites", []))))
        sites_ok = int(summary_obj.get("sites_http_200", 0))
        dev_issues = int(summary_obj.get("dev_issues", 0))
        design_issues = int(summary_obj.get("design_issues", 0))
        tsc_ok = bool(summary_obj.get("tsc_ok", True))
        beauty_ok = bool(summary_obj.get("beautyhelper_data_ok", True))

        issues: list[str] = []
        if sites_total == 0 or sites_ok < sites_total:
            issues.append(f"HTTP 200 sites {sites_ok}/{sites_total}")
        if dev_issues > 0:
            issues.append(f"dev_issues={dev_issues}")
        if design_issues > 0:
            issues.append(f"design_issues={design_issues}")
        if not tsc_ok:
            issues.append("tsc_ok=false")
        if not beauty_ok:
            issues.append("beautyhelper_data_ok=false")

        passed = len(issues) == 0
        return GateCheckResult(
            gate_id="showrooms_live_qa",
            passed=passed,
            status=RunStatus.PASS.value if passed else RunStatus.FAIL.value,
            summary=f"{sites_ok}/{sites_total} sites HTTP 200, defects={dev_issues + design_issues}",
            metrics={
                "sites_total": sites_total,
                "sites_http_200": sites_ok,
                "dev_issues": dev_issues,
                "design_issues": design_issues,
                "tsc_ok": tsc_ok,
                "checked_at": data.get("checked_at", ""),
            },
            issues=issues,
            duration_ms=_now_ms() - t0,
        )

    def _gate_youtube_health(self, target: str | None = None, **_: Any) -> GateCheckResult:
        t0 = _now_ms()
        if target:
            target_path = Path(target)
            if target_path.exists() and (target_path.is_dir() or target_path.suffix.lower() == ".mp4"):
                return self._run_hermes_gatekeeper(target_path, t0)

        oauth_path = self.root_dir / "data" / "youtube_oauth_health.json"
        buffer_path = self.root_dir / "data" / "youtube_buffer_status.json"

        issues: list[str] = []
        warnings: list[str] = []
        metrics: dict[str, Any] = {}

        if oauth_path.exists():
            try:
                oauth_data = json.loads(oauth_path.read_text(encoding="utf-8"))
                channels = oauth_data.get("channels", {})
                metrics["oauth_channels"] = len(channels)
                min_oauth_days: float | None = None
                for ch_name, info in channels.items():
                    if not isinstance(info, dict):
                        continue
                    ch_status = str(info.get("status", "OK")).upper()
                    days_left = info.get("days_left")
                    if days_left is None and info.get("issued_at"):
                        try:
                            issued = datetime.fromisoformat(str(info["issued_at"]))
                            age_days = (datetime.now() - issued.replace(tzinfo=None)).total_seconds() / 86400.0
                            days_left = round(7.0 - age_days, 1)
                        except Exception:
                            days_left = None
                    if days_left is not None:
                        days_val = float(days_left)
                        min_oauth_days = days_val if min_oauth_days is None else min(min_oauth_days, days_val)
                        if days_val <= 0:
                            issues.append(f"OAuth expired for {ch_name} ({days_val}d)")
                        elif days_val <= 2.0:
                            warnings.append(f"OAuth expiring soon for {ch_name} ({days_val}d left)")
                    if ch_status not in {"OK", "HEALTHY", "VALID"}:
                        issues.append(f"OAuth status {ch_status} for {ch_name}")
                if min_oauth_days is not None:
                    metrics["min_oauth_days_left"] = round(min_oauth_days, 1)
            except Exception as exc:
                issues.append(f"Failed to parse youtube_oauth_health.json: {exc}")
        else:
            warnings.append("Missing data/youtube_oauth_health.json")

        if buffer_path.exists():
            try:
                buf_data = json.loads(buffer_path.read_text(encoding="utf-8"))
                channels = buf_data.get("channels", {})
                metrics["buffer_channels"] = len(channels)
                min_buf_days: float | None = None
                for ch_name, info in channels.items():
                    if not isinstance(info, dict):
                        continue
                    days_left = info.get("days_left")
                    shorts_days = info.get("shorts_days_left")
                    for label, val in [("buffer", days_left), ("shorts_buffer", shorts_days)]:
                        if val is None:
                            continue
                        fval = float(val)
                        min_buf_days = fval if min_buf_days is None else min(min_buf_days, fval)
                        if fval < 2.0:
                            issues.append(f"{ch_name} {label} critical ({fval}d)")
                        elif fval < 5.0:
                            warnings.append(f"{ch_name} {label} below 5d target ({fval}d)")
                if min_buf_days is not None:
                    metrics["min_buffer_days_left"] = round(min_buf_days, 1)
            except Exception as exc:
                issues.append(f"Failed to parse youtube_buffer_status.json: {exc}")
        else:
            warnings.append("Missing data/youtube_buffer_status.json")

        if issues:
            status = RunStatus.FAIL.value
            passed = False
        elif warnings:
            status = RunStatus.WARN.value
            passed = True
        else:
            status = RunStatus.PASS.value
            passed = True

        all_notes = issues + warnings
        summary = (
            "; ".join(all_notes[:3])
            if all_notes
            else f"5ch OAuth & buffer healthy (min_buf={metrics.get('min_buffer_days_left', '?')}d)"
        )
        return GateCheckResult(
            gate_id="youtube_health",
            passed=passed,
            status=status,
            summary=summary,
            metrics=metrics,
            issues=all_notes,
            duration_ms=_now_ms() - t0,
        )

    def _run_hermes_gatekeeper(self, target_path: Path, t0: int) -> GateCheckResult:
        runner_script = self.root_dir / "scripts" / "hermes_gatekeeper" / "runner.py"
        if not runner_script.exists():
            return GateCheckResult(
                gate_id="youtube_health",
                passed=False,
                status=RunStatus.FAIL.value,
                summary="hermes_gatekeeper runner.py missing",
                issues=["Missing scripts/hermes_gatekeeper/runner.py"],
                duration_ms=_now_ms() - t0,
            )
        target_type = "docu" if target_path.is_dir() else "shorts"
        try:
            proc = subprocess.run(
                [
                    sys.executable,
                    "-m",
                    "scripts.hermes_gatekeeper.runner",
                    "--type",
                    target_type,
                    "--path",
                    str(target_path),
                    "--json",
                ],
                cwd=self.root_dir,
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=90,
            )
            passed = proc.returncode == 0
            return GateCheckResult(
                gate_id="youtube_health",
                passed=passed,
                status=RunStatus.PASS.value if passed else RunStatus.FAIL.value,
                summary=f"hermes_gatekeeper ({target_type}) {'PASS' if passed else 'FAIL'}",
                metrics={"target_type": target_type, "exit_code": proc.returncode},
                issues=[] if passed else [(proc.stderr or proc.stdout or "").strip()[:300]],
                duration_ms=_now_ms() - t0,
            )
        except Exception as exc:
            return GateCheckResult(
                gate_id="youtube_health",
                passed=False,
                status=RunStatus.FAIL.value,
                summary=f"hermes_gatekeeper error: {exc}",
                issues=[str(exc)],
                duration_ms=_now_ms() - t0,
            )

    def _find_ffprobe(self) -> str | None:
        bundled = (
            self.root_dir
            / "remotion_studio"
            / "node_modules"
            / "@remotion"
            / "compositor-win32-x64-msvc"
            / "ffprobe.exe"
        )
        if bundled.exists():
            return str(bundled)
        return shutil.which("ffprobe")

    def _probe_video(self, mp4_path: Path) -> tuple[dict[str, Any], list[str]]:
        ffprobe = self._find_ffprobe()
        if not ffprobe:
            return {"ffprobe_available": False}, []
        try:
            proc = subprocess.run(
                [
                    ffprobe,
                    "-v",
                    "quiet",
                    "-print_format",
                    "json",
                    "-show_streams",
                    "-show_format",
                    str(mp4_path),
                ],
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=20,
            )
            if proc.returncode != 0:
                return {"ffprobe_available": True}, [f"ffprobe failed for {mp4_path.name}"]
            info = json.loads(proc.stdout or "{}")
        except Exception as exc:
            return {"ffprobe_available": True}, [f"ffprobe error: {exc}"]

        streams = info.get("streams", [])
        fmt = info.get("format", {})
        video_stream = next((s for s in streams if s.get("codec_type") == "video"), None)
        audio_stream = next((s for s in streams if s.get("codec_type") == "audio"), None)
        issues: list[str] = []
        metrics: dict[str, Any] = {"ffprobe_available": True}

        if not video_stream:
            issues.append("No video stream found")
        else:
            w = int(video_stream.get("width", 0) or 0)
            h = int(video_stream.get("height", 0) or 0)
            metrics["width"] = w
            metrics["height"] = h
            if w <= 0 or h <= 0 or w >= h:
                issues.append(f"Expected 9:16 portrait video, got {w}x{h}")
            else:
                ratio = w / h
                if abs(ratio - (9 / 16)) > 0.08:
                    issues.append(f"Aspect ratio {ratio:.3f} deviates from 9:16 (0.5625)")

        if not audio_stream:
            issues.append("No audio stream found")

        dur_raw = fmt.get("duration")
        if dur_raw is not None:
            dur = float(dur_raw)
            metrics["duration_sec"] = round(dur, 2)
            if dur > 90.0:
                issues.append(f"Duration {dur:.1f}s exceeds 90s reel limit")
        return metrics, issues

    def _gate_reels_preflight(self, target: str | None = None, **_: Any) -> GateCheckResult:
        t0 = _now_ms()
        issues: list[str] = []
        warnings: list[str] = []
        metrics: dict[str, Any] = {}

        props_path: Path | None = None
        mp4_path: Path | None = None

        if target:
            cand = Path(target)
            if not cand.is_absolute():
                cand = self.root_dir / cand
            if not cand.exists():
                return GateCheckResult(
                    gate_id="reels_preflight",
                    passed=False,
                    status=RunStatus.FAIL.value,
                    summary=f"Target not found: {cand.name}",
                    issues=[f"Missing target file: {cand.name}"],
                    duration_ms=_now_ms() - t0,
                )
            if cand.suffix.lower() == ".json":
                props_path = cand
            elif cand.suffix.lower() == ".mp4":
                mp4_path = cand
        else:
            studio_dir = self.root_dir / "remotion_studio"
            if studio_dir.exists():
                ai_props = sorted(
                    studio_dir.glob("props_ai_reels_*.json"),
                    key=lambda p: p.stat().st_mtime,
                    reverse=True,
                )
                if ai_props:
                    props_path = ai_props[0]

        if props_path is not None:
            try:
                props_raw = props_path.read_text(encoding="utf-8")
                props_data = json.loads(props_raw)
                policy_res = self.policy_guard.evaluate(
                    division="external_content",
                    text=props_raw,
                    channel="public",
                )
                if not policy_res.allowed:
                    for v in policy_res.violations:
                        issues.append(f"[{v.rule_id}] {v.message}")

                if isinstance(props_data, dict):
                    slides = props_data.get("slides", [])
                    metrics["slides_count"] = len(slides) if isinstance(slides, list) else 0
                    requires_ai_label = bool(
                        props_data.get("photorealistic_ai")
                        or props_data.get("uses_ai_video")
                        or props_data.get("require_ai_label_check")
                    )
                    ai_checked = bool(
                        props_data.get("ai_label_checked")
                        or props_data.get("aiLabelChecked")
                    )
                    metrics["ai_label_required"] = requires_ai_label
                    if requires_ai_label or ai_checked:
                        metrics["ai_label_checked"] = ai_checked
                    if requires_ai_label and not ai_checked:
                        warnings.append(
                            "AI label confirmation flag (ai_label_checked) not set — verify IG 'Add AI label' toggle before upload."
                        )
            except Exception as exc:
                issues.append(f"Failed to parse props JSON: {exc}")

        if mp4_path is not None:
            v_metrics, v_issues = self._probe_video(mp4_path)
            metrics.update(v_metrics)
            issues.extend(v_issues)

        if props_path is None and mp4_path is None:
            warnings.append("No reel props or mp4 target found for inspection.")

        if issues:
            status = RunStatus.FAIL.value
            passed = False
        elif warnings:
            status = RunStatus.WARN.value
            passed = True
        else:
            status = RunStatus.PASS.value
            passed = True

        notes = issues + warnings
        target_label = (mp4_path or props_path).name if (mp4_path or props_path) else "none"
        summary = f"Reels preflight ({target_label}): {status}" + (f" — {notes[0]}" if notes else "")
        return GateCheckResult(
            gate_id="reels_preflight",
            passed=passed,
            status=status,
            summary=summary,
            metrics=metrics,
            issues=notes,
            duration_ms=_now_ms() - t0,
        )

    def _gate_cellhana_health(self, target: str | None = None, **_: Any) -> GateCheckResult:
        t0 = _now_ms()
        health_path = Path(target) if target else (self.root_dir / "data" / "cellhana_health.json")
        if not health_path.exists():
            return GateCheckResult(
                gate_id="cellhana_health",
                passed=True,
                status=RunStatus.WARN.value,
                summary="CellHana watchdog health file not found yet",
                metrics={"web_ok": False, "ollama_ok": False, "daemon_alive": False, "tunnel_active": False},
                issues=["Missing data/cellhana_health.json"],
                duration_ms=_now_ms() - t0,
            )

        try:
            data = json.loads(health_path.read_text(encoding="utf-8"))
        except Exception as exc:
            return GateCheckResult(
                gate_id="cellhana_health",
                passed=False,
                status=RunStatus.FAIL.value,
                summary=f"Failed to parse cellhana_health.json: {exc}",
                issues=[str(exc)],
                duration_ms=_now_ms() - t0,
            )

        web = data.get("web") or {}
        ollama = data.get("ollama") or {}
        daemon = data.get("mobile_daemon") or {}
        inbox = data.get("inbox") or {}

        web_ok = bool(web.get("ok"))
        build_match = bool(web.get("build_id_match", True))
        ollama_ok = bool(ollama.get("ok"))
        daemon_alive = bool(daemon.get("alive"))
        tunnel_active = bool(daemon.get("tunnel_active"))
        restarts_24h = int(data.get("restarts_24h", 0))
        inbox_managed = int(inbox.get("total_managed", 0))

        issues: list[str] = []
        warnings: list[str] = []

        checked_at = str(data.get("checked_at") or "")
        if checked_at:
            try:
                dt = datetime.fromisoformat(checked_at.replace("Z", "+00:00"))
                if dt.tzinfo is None:
                    dt = dt.replace(tzinfo=timezone.utc)
                age_min = (datetime.now(timezone.utc) - dt).total_seconds() / 60.0
                if age_min > 45:
                    warnings.append(f"Watchdog report stale ({int(age_min)}m old)")
            except Exception:
                pass

        if not web_ok:
            issues.append("CellHana web (:3000) offline")
        if not build_match:
            issues.append(".next BUILD_ID mismatch")
        if not ollama_ok:
            warnings.append("Ollama offline")
        if not daemon_alive:
            warnings.append("Mobile daemon offline")
        if not tunnel_active:
            warnings.append("External quick tunnel inactive")

        if issues:
            status = RunStatus.FAIL.value
            passed = False
        elif warnings:
            status = RunStatus.WARN.value
            passed = True
        else:
            status = RunStatus.PASS.value
            passed = True

        notes = issues + warnings
        summary = (
            "; ".join(notes[:3])
            if notes
            else f"Web :3000 · Ollama · Mobile Daemon · Tunnel online (24h restarts={restarts_24h}, inbox={inbox_managed})"
        )
        return GateCheckResult(
            gate_id="cellhana_health",
            passed=passed,
            status=status,
            summary=summary,
            metrics={
                "web_ok": web_ok,
                "ollama_ok": ollama_ok,
                "daemon_alive": daemon_alive,
                "tunnel_active": tunnel_active,
                "restarts_24h": restarts_24h,
                "inbox_managed": inbox_managed,
            },
            issues=notes,
            duration_ms=_now_ms() - t0,
        )
