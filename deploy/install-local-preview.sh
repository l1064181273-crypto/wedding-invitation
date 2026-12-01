#!/usr/bin/env bash
# Alibaba Cloud Linux 3: 安装独立的本机静态预览，不修改现有80/443服务。
set -euo pipefail
if [[ "$(id -u)" != 0 ]]; then
  echo '请以root运行此脚本。' >&2
  exit 1
fi
source /etc/os-release
if [[ "$ID" != alinux || "$VERSION_ID" != 3* ]]; then
  echo '此脚本仅适用于Alibaba Cloud Linux 3。' >&2
  exit 1
fi
BUNDLE_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
WEB_ROOT=/var/www/wedding
MARKER="$WEB_ROOT/.wedding-invitation-managed"
if [[ ! -f "$BUNDLE_DIR/site/index.html" || ! -f "$BUNDLE_DIR/site/music/zhe-jiu-shi-ai.mp3" ]]; then
  echo '部署包不完整。' >&2
  exit 1
fi
if [[ -e "$WEB_ROOT" && ! -f "$MARKER" ]]; then
  echo '/var/www/wedding已存在且不属于本部署，保留原目录并停止。' >&2
  exit 1
fi
if ss -H -ltn 'sport = :8008' | read -r _; then
  if ! systemctl is-active --quiet wedding-invitation; then
    echo '8008端口已被其他服务使用，请先核对。' >&2
    exit 1
  fi
fi
for target in /etc/nginx/wedding-invitation.conf /etc/systemd/system/wedding-invitation.service; do
  if [[ -e "$target" && ! -f "$MARKER" ]]; then
    echo "$target 已存在，请核对归属后再部署。" >&2
    exit 1
  fi
done
if ! command -v nginx >/dev/null 2>&1; then
  dnf -y install nginx
fi
install -d -m 0755 "$WEB_ROOT"
cp -a "$BUNDLE_DIR/site/." "$WEB_ROOT/"
touch "$MARKER"
find "$WEB_ROOT" -type d -exec chmod 0755 {} +
find "$WEB_ROOT" -type f -exec chmod 0644 {} +
chmod 0600 "$MARKER"
if command -v restorecon >/dev/null 2>&1; then
  restorecon -RF "$WEB_ROOT"
fi
install -m 0644 "$BUNDLE_DIR/deploy/nginx-standalone.conf" /etc/nginx/wedding-invitation.conf
install -m 0644 "$BUNDLE_DIR/deploy/wedding-invitation.service" /etc/systemd/system/wedding-invitation.service
nginx -t -c /etc/nginx/wedding-invitation.conf
systemctl daemon-reload
if systemctl is-active --quiet wedding-invitation; then
  systemctl reload wedding-invitation
else
  systemctl start wedding-invitation
fi
systemctl enable wedding-invitation
curl --fail --silent --show-error -H 'Host: lihaonany.cn' http://127.0.0.1:8008/ -o /tmp/wedding-index-check.html
grep -q '浩楠与艳艳' /tmp/wedding-index-check.html
AUDIO_CODE="$(curl --silent --show-error -H 'Range: bytes=0-1023' -o /tmp/wedding-audio-check.bin -w '%{http_code}' http://127.0.0.1:8008/music/zhe-jiu-shi-ai.mp3)"
[[ "$AUDIO_CODE" == 206 ]]
[[ "$(wc -c < /tmp/wedding-audio-check.bin)" -eq 1024 ]]
echo 'WEDDING_PREVIEW_OK: 首页200，音乐Range请求206，仅服务器本机127.0.0.1:8008可访问。'
