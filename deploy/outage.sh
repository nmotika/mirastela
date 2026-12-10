#!/bin/bash
# Recovery after an API outage. Run as root:  /opt/mirastela/deploy/outage.sh count|fix [SINCE]
set -euo pipefail
cd /opt/mirastela && sudo -u mirastela git pull -q --ff-only
systemd-run --wait --pipe --collect -p User=mirastela -p WorkingDirectory=/opt/mirastela/api \
  -p EnvironmentFile=/etc/mirastela.env /opt/mirastela/.venv/bin/python -u outage.py "$@"
