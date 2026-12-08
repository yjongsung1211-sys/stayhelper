"""Telemetry ledger and strict allowlist public snapshot exporter."""
from __future__ import annotations

import json
import re
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

from .models import RunRecord, RunStatus
from .policy_guard import PolicyGuard

WINDOWS_PATH_RE = re.compile(r"[A-Za-z]:\\[^\s\"'<>|]+")
UNIX_USER_PATH_RE = re.compile(r"/(?:Users|home)/[^\s\"'<>|]+")
ALLOWED_PUBLIC_METRIC_TYPES = (int, float, bool, str)


def sanitize_public_text(text: str) -> str:
    """Strip local filesystem paths from public-facing summary strings."""
    cleaned = WINDOWS_PATH_RE.sub("<LOCAL_PATH>", text or "")
    cleaned = UNIX_USER_PATH_RE.sub("<LOCAL_PATH>", cleaned)
    return cleaned


def _sanitize_metrics(metrics: dict[str, Any]) -> dict[str, Any]:
    safe: dict[str, Any] = {}
    for k, v in (metrics or {}).items():
        if isinstance(v, ALLOWED_PUBLIC_METRIC_TYPES):
            safe[str(k)] = sanitize_public_text(v) if isinstance(v, str) else v
    return safe


class TelemetryLedger:
    """Records full local run history and exports allowlisted public snapshots."""

    def __init__(self, root_dir: Path, config: dict[str, Any], policy_guard: PolicyGuard):
        self.root_dir = Path(root_dir)
        self.config = config
        self.policy_guard = policy_guard
        self.runs_path = self.root_dir / "data" / "harness_runs.jsonl"
        self.snapshot_path = self.root_dir / "data" / "harness_public_snapshot.json"

    def record(self, run: RunRecord) -> None:
        self.runs_path.parent.mkdir(parents=True, exist_ok=True)
        line = json.dumps(run.to_dict(), ensure_ascii=False)
        with self.runs_path.open("a", encoding="utf-8") as fh:
            fh.write(line + "\n")

    def load_runs(self, days: int = 7) -> list[dict[str, Any]]:
        if not self.runs_path.exists():
            return []
        cutoff = datetime.now(timezone.utc) - timedelta(days=days)
        records: list[dict[str, Any]] = []
        for raw in self.runs_path.read_text(encoding="utf-8", errors="ignore").splitlines():
            raw = raw.strip()
            if not raw:
                continue
            try:
                item = json.loads(raw)
            except Exception:
                continue
            ts_str = item.get("finished_at") or item.get("started_at")
            if ts_str:
                try:
                    dt = datetime.fromisoformat(str(ts_str).replace("Z", "+00:00"))
                    if dt.tzinfo is None:
                        dt = dt.replace(tzinfo=timezone.utc)
                    if dt < cutoff:
                        continue
                except Exception:
                    pass
            records.append(item)
        return records

    def summarize(self, days: int = 7) -> dict[str, Any]:
        runs = self.load_runs(days=days)
        pass_count = sum(1 for r in runs if r.get("status") == RunStatus.PASS.value)
        warn_count = sum(1 for r in runs if r.get("status") == RunStatus.WARN.value)
        fail_count = sum(1 for r in runs if r.get("status") == RunStatus.FAIL.value)
        blocked_count = sum(1 for r in runs if r.get("status") == RunStatus.BLOCKED.value)
        auto_healed_count = sum(1 for r in runs if r.get("healed") is True)
        executed = pass_count + warn_count + fail_count
        success_rate = round(((pass_count + warn_count) / executed) * 100.0, 1) if executed > 0 else 100.0

        latest_by_job: dict[str, dict[str, Any]] = {}
        for r in runs:
            jid = r.get("job_id")
            if jid:
                latest_by_job[str(jid)] = r

        return {
            "window_days": days,
            "total_runs": len(runs),
            "pass_count": pass_count,
            "warn_count": warn_count,
            "fail_count": fail_count,
            "blocked_count": blocked_count,
            "auto_healed_count": auto_healed_count,
            "success_rate_pct": success_rate,
            "monthly_cost_usd": float(self.config.get("monthly_cost_usd", 0.0)),
            "latest_by_job": latest_by_job,
        }

    def export_public_snapshot(self, days: int = 7, out_path: Path | None = None) -> dict[str, Any]:
        """Export strictly allowlisted, path-stripped, policy-checked public snapshot."""
        allowlist = set(self.config.get("public_allowlist", []))
        jobs_meta = self.config.get("jobs", {})
        all_runs = self.load_runs(days=days)
        public_runs = [r for r in all_runs if r.get("job_id") in allowlist]

        pass_count = sum(1 for r in public_runs if r.get("status") == RunStatus.PASS.value)
        warn_count = sum(1 for r in public_runs if r.get("status") == RunStatus.WARN.value)
        fail_count = sum(1 for r in public_runs if r.get("status") == RunStatus.FAIL.value)
        blocked_count = sum(1 for r in all_runs if r.get("status") == RunStatus.BLOCKED.value)
        auto_healed_count = sum(1 for r in public_runs if r.get("healed") is True)
        executed = pass_count + warn_count + fail_count
        success_rate = round(((pass_count + warn_count) / executed) * 100.0, 1) if executed > 0 else 100.0

        pipelines: dict[str, dict[str, Any]] = {}
        for r in public_runs:
            jid = str(r["job_id"])
            gate_results = r.get("gate_results") or []
            first_gate = gate_results[0] if gate_results and isinstance(gate_results[0], dict) else {}
            pipelines[jid] = {
                "job_id": jid,
                "public_label": jobs_meta.get(jid, {}).get("public_label", jid),
                "status": r.get("status"),
                "duration_ms": int(r.get("duration_ms", 0)),
                "healed": bool(r.get("healed", False)),
                "finished_at": r.get("finished_at"),
                "gate_summary": sanitize_public_text(
                    str(first_gate.get("summary") or r.get("summary") or "")
                ),
                "metrics": _sanitize_metrics(first_gate.get("metrics") or {}),
            }

        recent_events: list[dict[str, Any]] = []
        for r in reversed(public_runs[-15:]):
            jid = str(r["job_id"])
            recent_events.append(
                {
                    "job_id": jid,
                    "public_label": jobs_meta.get(jid, {}).get("public_label", jid),
                    "status": r.get("status"),
                    "healed": bool(r.get("healed", False)),
                    "finished_at": r.get("finished_at"),
                    "summary": sanitize_public_text(str(r.get("summary") or "")),
                }
            )

        snapshot = {
            "project": self.config.get("project_name", "SoloHarness"),
            "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "public_mode": True,
            "kpis": {
                "window_days": days,
                "success_rate_pct": success_rate,
                "total_public_runs": len(public_runs),
                "policy_blocks_caught": blocked_count,
                "auto_healed_count": auto_healed_count,
                "monthly_ai_cost_usd": float(self.config.get("monthly_cost_usd", 0.0)),
            },
            "pipelines": list(pipelines.values()),
            "recent_events": recent_events,
        }

        serialized = json.dumps(snapshot, ensure_ascii=False, indent=2)
        safety = self.policy_guard.assert_public_safe(serialized)
        if not safety.allowed:
            rules = ", ".join(v.rule_id for v in safety.violations)
            raise ValueError(f"Public snapshot aborted by PolicyGuard ({rules})")

        target_path = Path(out_path) if out_path else self.snapshot_path
        target_path.parent.mkdir(parents=True, exist_ok=True)
        target_path.write_text(serialized + "\n", encoding="utf-8")
        return snapshot
