# CellHana Private — 네오클라우드 3분 배포 매뉴얼

## 1. 권장 GPU 스펙
- **Standard (추천)**: NVIDIA L40S 48GB (`Qwen2.5-32B-Instruct-AWQ` + `Faster-Whisper large-v3-turbo` 동시 가동)
- **Budget / Serverless**: NVIDIA RTX 4090 24GB (`Qwen2.5-14B-Instruct-AWQ`)
- **Enterprise**: NVIDIA A100 80GB / H100 80GB (`Qwen2.5-72B-Instruct-AWQ`)

## 2. 3분 배포 절차 (RunPod Secure / Lambda / 국내 엘리스·NHN GPU 동일)
```bash
# 1. 환경변수 설정
cat << 'EOF' > .env
CLIENT_NAME=고객사명
API_SECRET_TOKEN=$(openssl rand -hex 32)
LLM_MODEL=Qwen/Qwen2.5-32B-Instruct-AWQ
WHISPER_MODEL=large-v3-turbo
EOF

# 2. 전용 격리 컨테이너 실행 (외부 AI API 호출 0%)
docker compose up -d --build

# 3. 헬스 체크
curl http://localhost:8080/health
```

## 3. 계약 해지 시 1초 영구 파기
```bash
curl -X POST http://localhost:8080/purge \
  -H "Authorization: Bearer $API_SECRET_TOKEN"
docker compose down -v
```
