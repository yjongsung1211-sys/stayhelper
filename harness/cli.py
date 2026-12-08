"""CLI entrypoint for SoloHarness."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

from .config import load_config
from .gates import GateRegistry
from .models import RunStatus
from .policy_guard import PolicyGuard
from .runner import HarnessRunner
from .telemetry import TelemetryLedger


def _configure_utf8() -> None:
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            try:
                stream.reconfigure(encoding="utf-8")
            except Exception:
                pass


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="harness", description="SoloHarness CLI")
    sub = parser.add_subparsers(dest="subcmd", required=True)

    p_check = sub.add_parser("check", help="Run one or all verification gates")
    p_check.add_argument("--gate", required=True, help="Gate ID or 'all'")
    p_check.add_argument("--target", default=None, help="Optional target file/dir")
    p_check.add_argument("--fresh", action="store_true", help="Run live QA script before reading report")
    p_check.add_argument("--json", action="store_true", help="Emit JSON output")

    p_run = sub.add_parser("run", help="Execute a harnessed job with policy + retries + telemetry")
    p_run.add_argument("--job", required=True, help="Job ID defined in config or custom ID")
    p_run.add_argument("--target", default=None, help="Optional target file/dir")
    p_run.add_argument("--fresh", action="store_true", help="Run live QA script fresh")
    p_run.add_argument("--dry-run", action="store_true", help="Skip external failure notifications")
    p_run.add_argument("--notify-on-fail", action="store_true", help="Notify Slack on final FAIL/BLOCKED")
    p_run.add_argument("--json", action="store_true", help="Emit JSON output")

    p_policy = sub.add_parser("policy-check", help="Evaluate text against PolicyGuard")
    p_policy.add_argument("--division", required=True, help="Target division or 'public'")
    p_policy.add_argument("--text", required=True, help="Text payload to check")
    p_policy.add_argument("--channel", default="", help="Optional channel name (e.g. jinaworld, public)")
    p_policy.add_argument("--json", action="store_true", help="Emit JSON output")

    p_snap = sub.add_parser("snapshot", help="Generate allowlisted public snapshot")
    p_snap.add_argument("--days", type=int, default=7, help="Lookback window in days")

    p_status = sub.add_parser("status", help="Show 7-day SoloHarness summary")
    p_status.add_argument("--days", type=int, default=7, help="Lookback window in days")
    p_status.add_argument("--json", action="store_true", help="Emit JSON output")

    return parser


def main(argv: list[str] | None = None, root_dir: Path | None = None) -> int:
    _configure_utf8()
    parser = build_parser()
    args = parser.parse_args(argv)
    resolved_root = Path(root_dir) if root_dir else Path(__file__).resolve().parent.parent
    config = load_config(resolved_root)
    guard = PolicyGuard(config)

    if args.subcmd == "policy-check":
        res = guard.evaluate(division=args.division, text=args.text, channel=args.channel)
        if args.json:
            print(json.dumps(res.to_dict(), ensure_ascii=False, indent=2))
        else:
            print(f"PolicyCheck: {'ALLOWED' if res.allowed else 'BLOCKED'}")
            for v in res.violations:
                print(f"  - [{v.severity}] {v.rule_id}: {v.message}")
        return 0 if res.allowed else 1

    if args.subcmd == "check":
        registry = GateRegistry(resolved_root, guard)
        gate_ids = registry.available_gates() if args.gate == "all" else [args.gate]
        results = [
            registry.run_gate(gid, target=args.target, run_fresh=args.fresh)
            for gid in gate_ids
        ]
        all_ok = all(r.passed for r in results)
        if args.json:
            print(json.dumps([r.to_dict() for r in results], ensure_ascii=False, indent=2))
        else:
            for r in results:
                print(f"[{r.status}] {r.gate_id} ({r.duration_ms}ms) — {r.summary}")
        return 0 if all_ok else 1

    if args.subcmd == "run":
        runner = HarnessRunner(resolved_root, config=config)
        rec = runner.run_job(
            job_id=args.job,
            target=args.target,
            run_fresh=args.fresh,
            dry_run=args.dry_run,
            notify_on_fail=args.notify_on_fail,
        )
        if args.json:
            print(json.dumps(rec.to_dict(), ensure_ascii=False, indent=2))
        else:
            healed_tag = " [AUTO-HEALED]" if rec.healed else ""
            print(
                f"[{rec.status}]{healed_tag} {rec.job_id} "
                f"(attempts={len(rec.attempts)}, {rec.duration_ms}ms, cost=${rec.cost_usd:.2f}) — {rec.summary}"
            )
        return 0 if rec.status in {RunStatus.PASS.value, RunStatus.WARN.value} else 1

    if args.subcmd == "snapshot":
        ledger = TelemetryLedger(resolved_root, config, guard)
        snap = ledger.export_public_snapshot(days=args.days)
        kpis = snap["kpis"]
        print(
            f"Public snapshot exported: {len(snap['pipelines'])} pipelines, "
            f"success={kpis['success_rate_pct']}%, blocks={kpis['policy_blocks_caught']}, "
            f"healed={kpis['auto_healed_count']}, cost=${kpis['monthly_ai_cost_usd']:.2f}"
        )
        return 0

    if args.subcmd == "status":
        ledger = TelemetryLedger(resolved_root, config, guard)
        summary = ledger.summarize(days=args.days)
        if args.json:
            print(json.dumps(summary, ensure_ascii=False, indent=2))
        else:
            print(
                f"SoloHarness ({summary['window_days']}d) | "
                f"Success: {summary['success_rate_pct']}% | "
                f"Runs: {summary['total_runs']} (PASS={summary['pass_count']}, WARN={summary['warn_count']}, "
                f"FAIL={summary['fail_count']}, BLOCKED={summary['blocked_count']}, HEALED={summary['auto_healed_count']}) | "
                f"Cost: ${summary['monthly_cost_usd']:.2f}"
            )
            for jid, r in summary["latest_by_job"].items():
                print(f"  - {jid}: [{r['status']}] {r['summary']}")
        return 0

    return 1
