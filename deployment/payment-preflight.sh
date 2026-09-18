#!/bin/bash
set -euo pipefail
file=/etc/nginx/conf.d/qeloratrading.conf
backup=/var/www/qeloratrading/payment-preflight-nginx.backup
if ! grep -q payment-preflight "$file"; then
  cp -p "$file" "$backup"
  sed -i '/    location ~ \/\\\. { deny all; }/a\    # payment-preflight\n    location = /api/payments/session { default_type application/json; return 503 '\''{"error":"Secure payment is temporarily unavailable. Please contact support."}'\''; }' "$file"
fi
nginx -t
systemctl reload nginx
grep -q payment-preflight "$file"
