#!/usr/bin/env bash
# 在 Ubuntu 上用 Docker Nginx 将 8445 反代到学习站 3780（与 gitea/immich 同类端口）
set -eu
mkdir -p "$HOME/nginx-sg"
cat > "$HOME/nginx-sg/default.conf" <<'NGX'
server {
    listen 8445 ssl;
    server_name libep.top;

    ssl_certificate /etc/letsencrypt/live/libep.top/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/libep.top/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    client_max_body_size 32M;

    location / {
        proxy_pass http://127.0.0.1:3780;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
NGX

docker rm -f sg-learning-proxy 2>/dev/null || true
IMG="nginx:1.27-alpine"
if ! docker image inspect "$IMG" >/dev/null 2>&1; then
  docker pull "$IMG" || docker pull docker.m.daocloud.io/library/nginx:1.27-alpine && \
    IMG="docker.m.daocloud.io/library/nginx:1.27-alpine"
fi
docker run -d --name sg-learning-proxy --restart unless-stopped --network host \
  -v "$HOME/nginx-sg/default.conf:/etc/nginx/conf.d/default.conf:ro" \
  -v /etc/letsencrypt:/etc/letsencrypt:ro \
  "$IMG"

sleep 2
docker ps
curl -sk -o /dev/null -w "https_8445=%{http_code}\n" https://127.0.0.1:8445/login || true
ss -lntp | grep -E '3780|8445' || true
