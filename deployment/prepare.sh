#!/bin/bash
set -euo pipefail
test ! -e /var/www/qeloratrading
mkdir -p /opt/qelora /var/www/qeloratrading/releases/20260914
cd /opt/qelora
curl -fsSLO https://nodejs.org/dist/v22.23.2/node-v22.23.2-linux-x64.tar.xz
curl -fsSL https://nodejs.org/dist/v22.23.2/SHASUMS256.txt -o SHASUMS256.txt
grep ' node-v22.23.2-linux-x64.tar.xz$' SHASUMS256.txt | sha256sum -c -
tar -xf node-v22.23.2-linux-x64.tar.xz
useradd --system --home-dir /var/www/qeloratrading --shell /sbin/nologin qelora
tar -xzf /tmp/qelora-source-20260914.tar.gz -C /var/www/qeloratrading/releases/20260914
chown -R qelora:qelora /var/www/qeloratrading
systemd-run --unit=qelora-build --property=User=qelora --property=WorkingDirectory=/var/www/qeloratrading/releases/20260914 --property=MemoryMax=1200M --property=CPUQuota=80% --property=Nice=15 --setenv=PATH=/opt/qelora/node-v22.23.2-linux-x64/bin:/usr/bin:/bin --setenv=NODE_OPTIONS=--max-old-space-size=768 --setenv=NEXT_TELEMETRY_DISABLED=1 /bin/bash -c 'npm ci --no-audit --no-fund && npm run build'
