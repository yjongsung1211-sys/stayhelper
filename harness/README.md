# SoloHarness

외부 의존성 0개·순수 Python 표준 라이브러리 기반의 1인 기업 통합 운영·콘텐츠 제어 하네스입니다.

## 핵심 구조
- `policy_guard.py`: 비용 $0 잠금, 외부 STT 금지, 트랙 A/B 격리, 외부 콘텐츠·시크릿 유출 차단
- `runner.py`: 사전/사후 정책 검사 + 최대 N회 백오프 재시도 + 텔레메트리 기록 + 실패 시 알림
- `gates.py`: 쇼룸 무결성(`showrooms_integrity`), 라이브 QA(`showrooms_live_qa`), 유튜브 5채널 건강도(`youtube_health`), 릴스 사전검수(`reels_preflight`)
- `telemetry.py`: 로컬 원장(`data/harness_runs.jsonl`) 기록 및 화이트리스트 공개 스냅샷(`data/harness_public_snapshot.json`) 생성

## CLI 사용법
```powershell
python -m harness check --gate all
python -m harness run --job showrooms_integrity
python -m harness run --job youtube_health
python -m harness snapshot
python -m harness status
python -m harness policy-check --division external_content --text "샘플 테스트"
```

## 보안 원칙 (Allowlist + Post-Scan)
1. 개인 실명 필터 등 민감 설정은 `.gitignore`된 `harness.local.json`에만 보관합니다.
2. `data/harness_public_snapshot.json`에는 `public_allowlist`에 등록된 파이프라인과 로컬 경로가 제거된 요약 지표만 통과합니다.
3. 직렬화 직후 `PolicyGuard.assert_public_safe()`가 비밀 키워드·토큰·차단 이름을 재검증하며, 1건이라도 발견 시 파일 생성을 즉시 중단합니다.
