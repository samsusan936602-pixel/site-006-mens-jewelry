#!/bin/bash
set -euo pipefail
release=${1:?Pass exact release directory}
case "$release" in /var/www/qeloratrading/releases/*) ;; *) exit 1;; esac
resolved=$(realpath "$release")
[[ "$resolved" == "$release" && -f "$release/.next/standalone/server.js" ]]
cp -a "$release/public/." "$release/.next/standalone/public/"
mkdir -p "$release/.next/standalone/.next/static" "$release/.next/standalone/scripts" "$release/.next/standalone/lib/payments"
cp -a "$release/.next/static/." "$release/.next/standalone/.next/static/"
cp -a "$release/scripts/." "$release/.next/standalone/scripts/"
cp -a "$release/lib/payments/." "$release/.next/standalone/lib/payments/"
chown -R root:qelora "$release/.next/standalone"
find "$release/.next/standalone" -type d -exec chmod 0750 {} +
find "$release/.next/standalone" -type f -exec chmod 0640 {} +
install -d -m 0750 -o qelora -g qelora "$release/.next/standalone/.next/cache"
install -d -m 0700 -o root -g root /var/backups/qelora-payments
cp -p /etc/systemd/system/qelora.service /var/backups/qelora-payments/qelora.service.before
cp -p /etc/nginx/conf.d/qeloratrading.conf /var/backups/qelora-payments/nginx.before
ln -sfn "$(readlink -f /var/www/qeloratrading/current)" /var/www/qeloratrading/previous
ln -sfn "$release/.next/standalone" /var/www/qeloratrading/current-next
mv -Tf /var/www/qeloratrading/current-next /var/www/qeloratrading/current
systemctl restart qelora qelora-payments-worker
for attempt in 1 2 3 4 5; do
 if curl -fsS http://127.0.0.1:3207/api/health >/dev/null; then systemctl is-active qelora qelora-payments-worker; exit 0; fi
 sleep 1
done
ln -sfn "$(readlink -f /var/www/qeloratrading/previous)" /var/www/qeloratrading/current-rollback
mv -Tf /var/www/qeloratrading/current-rollback /var/www/qeloratrading/current
systemctl restart qelora qelora-payments-worker
exit 1
