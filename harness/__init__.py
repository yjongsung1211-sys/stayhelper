"""SoloHarness: Zero-dependency operational & external content control harness."""
from .config import load_config
from .gates import GateRegistry
from .models import GateCheckResult, PolicyResult, PolicyViolation, RunAttempt, RunRecord, RunStatus, Severity
from .policy_guard import PolicyGuard
from .runner import HarnessRunner
from .telemetry import TelemetryLedger

__version__ = "0.1.0"

__all__ = [
    "__version__",
    "GateCheckResult",
    "GateRegistry",
    "HarnessRunner",
    "PolicyGuard",
    "PolicyResult",
    "PolicyViolation",
    "RunAttempt",
    "RunRecord",
    "RunStatus",
    "Severity",
    "TelemetryLedger",
    "load_config",
]
