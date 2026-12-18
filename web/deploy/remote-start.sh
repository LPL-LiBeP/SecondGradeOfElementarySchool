#!/usr/bin/env bash
# 启动学习站并持久化（nohup）
set -eu
export NVM_DIR="$HOME/.nvm"
# shellcheck disable=SC1091
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

APP_DIR="$HOME/SecondGradeOfElementarySchool/web"
LOG_DIR="$HOME/logs"
mkdir -p "$LOG_DIR"
cd "$APP_DIR"

if [ ! -f .env ]; then
  cp .env.example .env
fi
grep -q '^HOST=' .env && sed -i 's/^HOST=.*/HOST=0.0.0.0/' .env || echo 'HOST=0.0.0.0' >> .env
grep -q '^PORT=' .env || echo 'PORT=3780' >> .env
grep -q '^SESSION_SECRET=' .env || echo "SESSION_SECRET=$(openssl rand -hex 24)" >> .env

pkill -f 'node server.mjs' 2>/dev/null || true
sleep 1
nohup node server.mjs > "$LOG_DIR/sg-learning.log" 2>&1 &
echo $! > "$LOG_DIR/sg-learning.pid"
sleep 1
curl -s -o /dev/null -w "login=%{http_code}\n" http://127.0.0.1:3780/login
echo "pid=$(cat "$LOG_DIR/sg-learning.pid")"