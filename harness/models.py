"""Core data models for SoloHarness."""
from __future__ import annotations

from dataclasses import asdict, dataclass, field
from enum import Enum
from typing import Any


class Severity(str, Enum):
    """Severity levels for policy violations and gate diagnostics."""

    INFO = "INFO"
    WARN = "WARN"
    ERROR = "ERROR"
    CRITICAL = "CRITICAL"


class RunStatus(str, Enum):
    """Standard execution statuses across all harness-managed jobs."""

    PASS = "PASS"
    WARN = "WARN"
    FAIL = "FAIL"
    BLOCKED = "BLOCKED"


@dataclass
class PolicyViolation:
    """Represents a single policy rule breach caught by PolicyGuard."""

    rule_id: str
    severity: str
    message: str
    matched: str = ""

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass
class PolicyResult:
    """Aggregated result of a PolicyGuard check."""

    allowed: bool
    violations: list[PolicyViolation] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        return {
            "allowed": self.allowed,
            "violations": [v.to_dict() for v in self.violations],
        }


@dataclass
class GateCheckResult:
    """Standardized PASS/WARN/FAIL verdict emitted by a verification gate."""

    gate_id: str
    passed: bool
    status: str
    summary: str
    metrics: dict[str, Any] = field(default_factory=dict)
    issues: list[str] = field(default_factory=list)
    duration_ms: int = 0

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass
class RunAttempt:
    """Telemetry for a single execution attempt inside HarnessRunner."""

    attempt: int
    returncode: int
    duration_ms: int
    error: str = ""

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass
class RunRecord:
    """Complete immutable ledger entry for a single harnessed job run."""

    run_id: str
    job_id: str
    division: str
    status: str
    started_at: str
    finished_at: str
    duration_ms: int
    attempts: list[RunAttempt] = field(default_factory=list)
    healed: bool = False
    policy_violations: list[dict[str, Any]] = field(default_factory=list)
    gate_results: list[dict[str, Any]] = field(default_factory=list)
    summary: str = ""
    cost_usd: float = 0.0
    public_safe: bool = False

    def to_dict(self) -> dict[str, Any]:
        return {
            "run_id": self.run_id,
            "job_id": self.job_id,
            "division": self.division,
            "status": self.status,
            "started_at": self.started_at,
            "finished_at": self.finished_at,
            "duration_ms": self.duration_ms,
            "attempts": [a.to_dict() for a in self.attempts],
            "healed": self.healed,
            "policy_violations": list(self.policy_violations),
            "gate_results": list(self.gate_results),
            "summary": self.summary,
            "cost_usd": self.cost_usd,
            "public_safe": self.public_safe,
        }
