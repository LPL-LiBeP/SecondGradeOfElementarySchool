#!/usr/bin/env bash
# 用 systemd 用户服务托管学习站：开机自启 + 崩溃自动拉起（不需要 root / sudo）
# 用法：在仓库内执行  bash web/deploy/install-service.sh
set -eu

APP_DIR="${APP_DIR:-$HOME/SecondGradeOfElementarySchool/web}"
UNIT_SRC="$(cd "$(dirname "$0")" && pwd)/sg-learning.service"
UNIT_DST="$HOME/.config/systemd/user/sg-learning.service"

[ -d "$APP_DIR" ] || { echo "找不到 $APP_DIR"; exit 1; }
mkdir -p "$HOME/.config/systemd/user" "$HOME/logs"
cp "$UNIT_SRC" "$UNIT_DST"

# 允许用户服务在未登录时继续运行（重启后自动拉起的前提）
loginctl enable-linger "$USER" 2>/dev/null || \
  echo "[提示] enable-linger 失败，重启后可能不会自动启动；可执行：sudo loginctl enable-linger $USER"

export XDG_RUNTIME_DIR="/run/user/$(id -u)"
systemctl --user daemon-reload
systemctl --user enable sg-learning.service
systemctl --user restart sg-learning.service

sleep 3
systemctl --user --no-pager status sg-learning.service | head -5 || true
curl -s -o /dev/null -w "3780 login=%{http_code}\n" --max-time 8 http://127.0.0.1:3780/login || true
echo "完成。日志：tail -f ~/logs/sg-learning.log"
