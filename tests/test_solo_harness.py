"""Unit & integration tests for SoloHarness (zero-cost, isolated temp dirs)."""
from __future__ import annotations

import json
import sys
import tempfile
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from harness import GateRegistry, HarnessRunner, PolicyGuard, RunRecord, RunStatus, TelemetryLedger, load_config


class TestPolicyGuard(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.tmp_root = Path(self.tmp.name)
        (self.tmp_root / "harness.local.json").write_text(
            json.dumps({"blocked_names": ["테스트보호실명"]}, ensure_ascii=False),
            encoding="utf-8",
        )
        self.config = load_config(self.tmp_root)
        self.guard = PolicyGuard(self.config)

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def test_blocks_billing_and_external_stt(self) -> None:
        res_bill = self.guard.evaluate(
            division="div1_commerce",
            text="normal job",
            env={"ENABLE_GOOGLE_CLOUD_BILLING": "true"},
        )
        self.assertFalse(res_bill.allowed)
        self.assertTrue(any(v.rule_id == "COST_LOCK_BILLING_ENABLED" for v in res_bill.violations))

        res_stt = self.guard.evaluate(
            division="div2_media",
            text="POST https://speech.googleapis.com/v1/speech:recognize",
            env={},
        )
        self.assertFalse(res_stt.allowed)
        self.assertTrue(any(v.rule_id == "EXTERNAL_STT_FORBIDDEN" for v in res_stt.violations))

        res_whisper = self.guard.evaluate(
            division="div2_media",
            text="https://api.openai.com/v1/audio/transcriptions",
            env={},
        )
        self.assertFalse(res_whisper.allowed)

    def test_track_isolation_blocks_cross_contamination(self) -> None:
        res_a_in_b = self.guard.evaluate(division="div4_aidc", text="센컴 R&D 브리핑", env={})
        self.assertFalse(res_a_in_b.allowed)
        self.assertEqual(res_a_in_b.violations[0].rule_id, "TRACK_CROSS_CONTAMINATION")

        res_legacy_in_b = self.guard.evaluate(division="div4_aidc", text="샘컴 원천기술", env={})
        self.assertFalse(res_legacy_in_b.allowed)

        res_b_in_a = self.guard.evaluate(division="div4_quantum", text="화천퍼스트 AIDC 딜", env={})
        self.assertFalse(res_b_in_a.allowed)
        self.assertEqual(res_b_in_a.violations[0].rule_id, "TRACK_CROSS_CONTAMINATION")

        res_priv_pub = self.guard.evaluate(division="public", text="센컴과 AIDC 공개", channel="public", env={})
        self.assertFalse(res_priv_pub.allowed)
        self.assertEqual(res_priv_pub.violations[0].rule_id, "PRIVATE_TRACK_LEAK")

    def test_blocks_names_urls_and_secrets_and_allows_clean(self) -> None:
        res_name = self.guard.evaluate(
            division="div2_media",
            text="오늘 브이로그 테스트보호실명 등장",
            channel="jinaworld",
            env={},
        )
        self.assertFalse(res_name.allowed)
        self.assertEqual(res_name.violations[0].rule_id, "BLOCKED_PERSONAL_NAME")

        res_url = self.guard.evaluate(
            division="external_content",
            text="Check https://stylinghelper.com/?lang=en and yesstyle.com",
            channel="public",
            env={},
        )
        self.assertFalse(res_url.allowed)
        self.assertGreaterEqual(len(res_url.violations), 2)

        res_secret = self.guard.evaluate(
            division="secretariat",
            text="token=xoxb-1234567890-abcdefghi and AIzaSyDummyKeyValue1234567890123",
            env={},
        )
        self.assertFalse(res_secret.allowed)
        self.assertTrue(any(v.rule_id == "SECRET_EXPOSURE" for v in res_secret.violations))

        res_clean = self.guard.evaluate(
            division="external_content",
            text="1인 기업 AI 하네스 무인 운영 점검 완료",
            channel="public",
            env={"ENABLE_GOOGLE_CLOUD_BILLING": "false"},
        )
        self.assertTrue(res_clean.allowed)


class TestHarnessRunner(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.tmp_root = Path(self.tmp.name)
        self.config = load_config(self.tmp_root)
        self.notifications: list[tuple[str, str, str]] = []
        self.runner = HarnessRunner(
            root_dir=self.tmp_root,
            config=self.config,
            notifier=lambda div, title, msg: self.notifications.append((div, title, msg)),
        )

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def test_preflight_block_skips_execution(self) -> None:
        marker = self.tmp_root / "should_not_exist.txt"
        cmd = [sys.executable, "-c", f"from pathlib import Path; Path(r'{marker}').write_text('ran')"]
        rec = self.runner.run_job(
            job_id="reels_preflight",
            command=cmd,
            division="external_content",
            payload_text="AIDC 내부 기밀 유출 테스트",
            channel="public",
            dry_run=True,
            env={},
        )
        self.assertEqual(rec.status, RunStatus.BLOCKED.value)
        self.assertEqual(len(rec.attempts), 0)
        self.assertFalse(marker.exists())

    def test_transient_failure_heals_on_retry(self) -> None:
        counter_file = self.tmp_root / "count.txt"
        script = (
            f"from pathlib import Path; import sys; p = Path(r'{counter_file}'); "
            "n = int(p.read_text()) + 1 if p.exists() else 1; p.write_text(str(n)); "
            "sys.exit(1 if n == 1 else 0)"
        )
        rec = self.runner.run_job(
            job_id="showrooms_integrity",
            command=[sys.executable, "-c", script],
            gate_id="",
            max_retries=2,
            backoff_sec=0.0,
            dry_run=True,
            env={},
        )
        self.assertEqual(rec.status, RunStatus.PASS.value)
        self.assertTrue(rec.healed)
        self.assertEqual(len(rec.attempts), 2)

    def test_exhausted_retries_respect_dry_run_and_notify(self) -> None:
        fail_cmd = [sys.executable, "-c", "import sys; sys.stderr.write('boom'); sys.exit(2)"]
        rec_dry = self.runner.run_job(
            job_id="showrooms_integrity",
            command=fail_cmd,
            gate_id="",
            max_retries=1,
            backoff_sec=0.0,
            dry_run=True,
            notify_on_fail=True,
            env={},
        )
        self.assertEqual(rec_dry.status, RunStatus.FAIL.value)
        self.assertEqual(len(rec_dry.attempts), 2)
        self.assertEqual(len(self.notifications), 0)

        rec_live = self.runner.run_job(
            job_id="showrooms_integrity",
            command=fail_cmd,
            gate_id="",
            max_retries=1,
            backoff_sec=0.0,
            dry_run=False,
            notify_on_fail=True,
            env={},
        )
        self.assertEqual(rec_live.status, RunStatus.FAIL.value)
        self.assertEqual(len(self.notifications), 1)
        self.assertEqual(self.notifications[0][0], "div1_commerce")


class TestTelemetrySnapshot(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.tmp_root = Path(self.tmp.name)
        self.config = load_config(self.tmp_root)
        self.guard = PolicyGuard(self.config)
        self.ledger = TelemetryLedger(self.tmp_root, self.config, self.guard)

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def _make_record(self, job_id: str, status: str, summary: str, healed: bool = False) -> RunRecord:
        now_iso = datetime.now(timezone.utc).isoformat(timespec="seconds")
        return RunRecord(
            run_id=f"run_{job_id}",
            job_id=job_id,
            division="div1_commerce",
            status=status,
            started_at=now_iso,
            finished_at=now_iso,
            duration_ms=120,
            healed=healed,
            summary=summary,
            cost_usd=0.0,
            public_safe=True,
        )

    def test_allowlist_filtering_and_kpis_and_path_stripping(self) -> None:
        self.ledger.record(
            self._make_record(
                "showrooms_integrity",
                RunStatus.PASS.value,
                r"Passed C:\Users\secret\repo\scripts\verify.mjs",
                healed=True,
            )
        )
        self.ledger.record(self._make_record("div4_aidc_briefing", RunStatus.PASS.value, "AIDC internal briefing"))
        self.ledger.record(self._make_record("div4_quantum_note", RunStatus.BLOCKED.value, "센컴 blocked"))

        summary = self.ledger.summarize(days=7)
        self.assertEqual(summary["total_runs"], 3)
        self.assertEqual(summary["blocked_count"], 1)
        self.assertEqual(summary["auto_healed_count"], 1)
        self.assertEqual(summary["success_rate_pct"], 100.0)
        self.assertEqual(summary["monthly_cost_usd"], 0.0)

        snap = self.ledger.export_public_snapshot(days=7)
        job_ids = [p["job_id"] for p in snap["pipelines"]]
        self.assertEqual(job_ids, ["showrooms_integrity"])
        self.assertNotIn("C:\\Users", json.dumps(snap))
        self.assertEqual(snap["kpis"]["policy_blocks_caught"], 1)
        self.assertEqual(snap["kpis"]["auto_healed_count"], 1)

    def test_aborts_if_private_keyword_leaks_into_allowlisted_job(self) -> None:
        for leak in ["센컴 프로젝트", "샘컴 오타", "AIDC M&A", "xoxb-1234567890-abcdefghi"]:
            with tempfile.TemporaryDirectory() as td:
                cfg = load_config(Path(td))
                ledger = TelemetryLedger(Path(td), cfg, PolicyGuard(cfg))
                ledger.record(self._make_record("showrooms_integrity", RunStatus.PASS.value, leak))
                with self.assertRaises(ValueError):
                    ledger.export_public_snapshot(days=7)
                self.assertFalse(ledger.snapshot_path.exists())


class TestGateRegistry(unittest.TestCase):
    def test_real_showrooms_integrity_gate_passes(self) -> None:
        cfg = load_config(ROOT_DIR)
        registry = GateRegistry(ROOT_DIR, PolicyGuard(cfg))
        res = registry.run_gate("showrooms_integrity")
        self.assertTrue(res.passed, msg=res.summary)
        self.assertEqual(res.status, RunStatus.PASS.value)

    def test_youtube_health_flags_expiring_oauth_and_low_buffer(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            data_dir = root / "data"
            data_dir.mkdir(parents=True)
            (data_dir / "youtube_oauth_health.json").write_text(
                json.dumps({"channels": {"LanguageLoop": {"status": "OK", "days_left": 1.5}}}),
                encoding="utf-8",
            )
            (data_dir / "youtube_buffer_status.json").write_text(
                json.dumps({"channels": {"KoreanLoop": {"days_left": 3.5, "shorts_days_left": 3.0}}}),
                encoding="utf-8",
            )
            cfg = load_config(root)
            registry = GateRegistry(root, PolicyGuard(cfg))
            res = registry.run_gate("youtube_health")
            self.assertEqual(res.status, RunStatus.WARN.value)
            self.assertTrue(res.passed)
            self.assertEqual(len(res.issues), 3)

    def test_reels_preflight_checks_policy_and_ai_label(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            cfg = load_config(root)
            registry = GateRegistry(root, PolicyGuard(cfg))

            bad_props = root / "bad_props.json"
            bad_props.write_text(json.dumps({"title": "Check ?lang=en", "ai_label_checked": True}), encoding="utf-8")
            res_bad = registry.run_gate("reels_preflight", target=str(bad_props))
            self.assertFalse(res_bad.passed)
            self.assertEqual(res_bad.status, RunStatus.FAIL.value)

            card_props = root / "card_props.json"
            card_props.write_text(json.dumps({"title": "Clean Card-News Reel"}), encoding="utf-8")
            res_card = registry.run_gate("reels_preflight", target=str(card_props))
            self.assertTrue(res_card.passed)
            self.assertEqual(res_card.status, RunStatus.PASS.value)

            warn_props = root / "warn_props.json"
            warn_props.write_text(
                json.dumps({"title": "Photorealistic AI Reel", "photorealistic_ai": True}),
                encoding="utf-8",
            )
            res_warn = registry.run_gate("reels_preflight", target=str(warn_props))
            self.assertTrue(res_warn.passed)
            self.assertEqual(res_warn.status, RunStatus.WARN.value)

            ok_props = root / "ok_props.json"
            ok_props.write_text(
                json.dumps({"title": "Photorealistic AI Reel", "photorealistic_ai": True, "ai_label_checked": True}),
                encoding="utf-8",
            )
            res_ok = registry.run_gate("reels_preflight", target=str(ok_props))
            self.assertTrue(res_ok.passed)
            self.assertEqual(res_ok.status, RunStatus.PASS.value)

    def test_cellhana_health_gate_and_no_tunnel_url_leak(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            data_dir = root / "data"
            data_dir.mkdir(parents=True)
            cfg = load_config(root)
            guard = PolicyGuard(cfg)
            registry = GateRegistry(root, guard)
            now_iso = datetime.now(timezone.utc).isoformat(timespec="seconds")

            health_file = data_dir / "cellhana_health.json"
            health_file.write_text(
                json.dumps(
                    {
                        "checked_at": now_iso,
                        "web": {"ok": True, "build_id_match": True},
                        "ollama": {"ok": True},
                        "mobile_daemon": {
                            "alive": True,
                            "tunnel_active": True,
                            "tunnel_url": "https://secret-demo.trycloudflare.com",
                        },
                        "inbox": {"total_managed": 12},
                        "restarts_24h": 0,
                    }
                ),
                encoding="utf-8",
            )
            res_ok = registry.run_gate("cellhana_health")
            self.assertTrue(res_ok.passed)
            self.assertEqual(res_ok.status, RunStatus.PASS.value)
            self.assertNotIn("trycloudflare.com", json.dumps(res_ok.to_dict()))

            runner = HarnessRunner(root_dir=root, config=cfg)
            runner.run_job(job_id="cellhana_health", dry_run=True)
            snap_text = (data_dir / "harness_public_snapshot.json").read_text(encoding="utf-8")
            self.assertNotIn("trycloudflare.com", snap_text)

            health_file.write_text(
                json.dumps(
                    {
                        "checked_at": now_iso,
                        "web": {"ok": True, "build_id_match": True},
                        "ollama": {"ok": True},
                        "mobile_daemon": {"alive": True, "tunnel_active": False},
                    }
                ),
                encoding="utf-8",
            )
            res_warn = registry.run_gate("cellhana_health")
            self.assertTrue(res_warn.passed)
            self.assertEqual(res_warn.status, RunStatus.WARN.value)

            health_file.write_text(
                json.dumps(
                    {
                        "checked_at": now_iso,
                        "web": {"ok": False, "build_id_match": True},
                        "ollama": {"ok": True},
                        "mobile_daemon": {"alive": True, "tunnel_active": True},
                    }
                ),
                encoding="utf-8",
            )
            res_fail = registry.run_gate("cellhana_health")
            self.assertFalse(res_fail.passed)
            self.assertEqual(res_fail.status, RunStatus.FAIL.value)

    def test_inbox_classify_routes_sencom_aidc_and_reels(self) -> None:
        from scripts.auto_cellhana_inbox_organizer import classify

        self.assertEqual(classify("센컴_회의록.md", "원천기술 로드맵"), "01_TrackA_딥테크_센컴퀀텀")
        self.assertEqual(classify("AIDC_전략.md", "전력 수배전 M&A"), "02_TrackB_AIDC_전력MA")
        self.assertEqual(classify("릴스_소재_훅.txt", "1인 기업 자동화"), "05_릴스_콘텐츠_후보")


if __name__ == "__main__":
    unittest.main()
