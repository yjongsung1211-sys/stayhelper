"""Unified execution runner with pre/post policy checks, retry loop, and reporting."""
from __future__ import annotations

import subprocess
import time
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Callable

from .config import load_config
from .gates import GateRegistry
from .models import RunAttempt, RunRecord, RunStatus
from .policy_guard import PolicyGuard
from .telemetry import TelemetryLedger


def _default_slack_notifier(root_dir: Path, division: str, title: str, message: str) -> None:
    import sys

    if str(root_dir) not in sys.path:
        sys.path.insert(0, str(root_dir))
    from scripts.slack_reporter import send_slack_report

    send_slack_report(division, message, title=title)


class HarnessRunner:
    """Orchestrates policy checks, execution retries, gates, and telemetry."""

    def __init__(
        self,
        root_dir: Path | None = None,
        config: dict[str, Any] | None = None,
        notifier: Callable[[str, str, str], Any] | None = None,
    ):
        self.root_dir = Path(root_dir) if root_dir else Path(__file__).resolve().parent.parent
        self.config = config if config is not None else load_config(self.root_dir)
        self.policy_guard = PolicyGuard(self.config)
        self.gates = GateRegistry(self.root_dir, self.policy_guard)
        self.telemetry = TelemetryLedger(self.root_dir, self.config, self.policy_guard)
        self.notifier = notifier

    def _notify_failure(self, division: str, title: str, message: str) -> None:
        if self.notifier is not None:
            self.notifier(division, title, message)
            return
        _default_slack_notifier(self.root_dir, division, title, message)

    def _safe_export_snapshot(self) -> str | None:
        try:
            self.telemetry.export_public_snapshot()
            return None
        except ValueError as exc:
            return str(exc)

    def run_job(
        self,
        job_id: str,
        command: list[str] | None = None,
        gate_id: str | None = None,
        division: str | None = None,
        payload_text: str = "",
        channel: str = "",
        max_retries: int | None = None,
        backoff_sec: float | None = None,
        timeout_sec: int | None = None,
        dry_run: bool = False,
        notify_on_fail: bool = False,
        target: str | None = None,
        env: dict[str, str] | None = None,
        allow_paid: bool = False,
        run_fresh: bool = False,
    ) -> RunRecord:
        job_cfg = self.config.get("jobs", {}).get(job_id, {})
        resolved_division = division or job_cfg.get("division", "secretariat")
        resolved_gate = gate_id if gate_id is not None else job_cfg.get("gate_id")
        retries = max_retries if max_retries is not None else int(
            job_cfg.get("max_retries", self.config.get("default_max_retries", 2))
        )
        backoff = backoff_sec if backoff_sec is not None else float(
            self.config.get("default_backoff_sec", 1.5)
        )
        timeout = timeout_sec if timeout_sec is not None else int(
            self.config.get("default_timeout_sec", 120)
        )

        started_dt = datetime.now(timezone.utc)
        t0 = time.monotonic()
        run_id = uuid.uuid4().hex[:12]

        cmd_str = " ".join(command) if command else ""
        pre_text = f"{payload_text}\n{cmd_str}".strip()
        pre_policy = self.policy_guard.evaluate(
            division=resolved_division,
            text=pre_text,
            channel=channel,
            env=env,
            allow_paid=allow_paid,
        )

        if not pre_policy.allowed:
            finished_dt = datetime.now(timezone.utc)
            violations_dicts = [v.to_dict() for v in pre_policy.violations]
            summary = f"BLOCKED by PolicyGuard: {', '.join(v.rule_id for v in pre_policy.violations)}"
            record = RunRecord(
                run_id=run_id,
                job_id=job_id,
                division=resolved_division,
                status=RunStatus.BLOCKED.value,
                started_at=started_dt.isoformat(timespec="seconds"),
                finished_at=finished_dt.isoformat(timespec="seconds"),
                duration_ms=int((time.monotonic() - t0) * 1000),
                attempts=[],
                healed=False,
                policy_violations=violations_dicts,
                gate_results=[],
                summary=summary,
                cost_usd=0.0,
                public_safe=job_id in set(self.config.get("public_allowlist", [])),
            )
            self.telemetry.record(record)
            self._safe_export_snapshot()
            if notify_on_fail and not dry_run:
                self._notify_failure(
                    resolved_division,
                    f"[SoloHarness BLOCKED] {job_id}",
                    f"Job: {job_id}\nStatus: BLOCKED\nReason: {summary}",
                )
            return record

        attempts: list[RunAttempt] = []
        gate_results_dicts: list[dict[str, Any]] = []
        post_violations: list[dict[str, Any]] = []
        final_status = RunStatus.PASS.value
        final_summary = ""

        for attempt_num in range(1, retries + 2):
            a_t0 = time.monotonic()
            attempt_rc = 0
            attempt_err = ""
            attempt_out = ""
            gate_results_dicts = []

            if command:
                try:
                    proc = subprocess.run(
                        command,
                        cwd=self.root_dir,
                        capture_output=True,
                        text=True,
                        encoding="utf-8",
                        errors="replace",
                        timeout=timeout,
                    )
                    attempt_rc = proc.returncode
                    attempt_out = (proc.stdout or "").strip()
                    attempt_err = (proc.stderr or "").strip()
                except Exception as exc:
                    attempt_rc = 1
                    attempt_err = str(exc)

            gate_status = RunStatus.PASS.value
            if attempt_rc == 0 and resolved_gate:
                gate_res = self.gates.run_gate(
                    resolved_gate, target=target, run_fresh=run_fresh
                )
                gate_results_dicts.append(gate_res.to_dict())
                gate_status = gate_res.status
                final_summary = gate_res.summary
                if not gate_res.passed:
                    attempt_rc = 1
                    attempt_err = "; ".join(gate_res.issues[:3])
            elif attempt_rc == 0:
                lines = [ln.strip() for ln in attempt_out.splitlines() if ln.strip()]
                final_summary = lines[-1] if lines else f"{job_id} completed"
            else:
                final_summary = attempt_err or f"Command exited with code {attempt_rc}"

            attempts.append(
                RunAttempt(
                    attempt=attempt_num,
                    returncode=attempt_rc,
                    duration_ms=int((time.monotonic() - a_t0) * 1000),
                    error=attempt_err[:300],
                )
            )

            post_policy = self.policy_guard.evaluate(
                division=resolved_division,
                text=f"{attempt_out}\n{final_summary}",
                channel=channel,
                env=env,
                allow_paid=allow_paid,
            )
            if not post_policy.allowed:
                post_violations = [v.to_dict() for v in post_policy.violations]
                final_status = RunStatus.BLOCKED.value
                final_summary = f"POST-FLIGHT BLOCKED: {', '.join(v.rule_id for v in post_policy.violations)}"
                break

            if attempt_rc == 0:
                final_status = gate_status
                break

            final_status = RunStatus.FAIL.value
            if attempt_num <= retries and backoff > 0:
                time.sleep(backoff * attempt_num)

        healed = final_status == RunStatus.PASS.value and len(attempts) > 1
        finished_dt = datetime.now(timezone.utc)
        record = RunRecord(
            run_id=run_id,
            job_id=job_id,
            division=resolved_division,
            status=final_status,
            started_at=started_dt.isoformat(timespec="seconds"),
            finished_at=finished_dt.isoformat(timespec="seconds"),
            duration_ms=int((time.monotonic() - t0) * 1000),
            attempts=attempts,
            healed=healed,
            policy_violations=post_violations,
            gate_results=gate_results_dicts,
            summary=final_summary,
            cost_usd=0.0,
            public_safe=(
                job_id in set(self.config.get("public_allowlist", []))
                and len(post_violations) == 0
            ),
        )
        self.telemetry.record(record)
        snap_err = self._safe_export_snapshot()
        if snap_err and record.public_safe:
            record.summary = f"{record.summary} | Snapshot warning: {snap_err}"

        if final_status in {RunStatus.FAIL.value, RunStatus.BLOCKED.value} and notify_on_fail and not dry_run:
            self._notify_failure(
                resolved_division,
                f"[SoloHarness {final_status}] {job_id}",
                f"Job: {job_id}\nStatus: {final_status} (attempts={len(attempts)})\nDetail: {final_summary}",
            )
        return record
