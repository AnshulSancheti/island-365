#!/usr/bin/env bash
# Make one island public by name, with its lines readable: ./feature.sh <public id> <address> <Name> [--local]
# Only do this for your own island. Everyone else's lines stay encrypted.
set -euo pipefail
cd "$(dirname "$0")"
[[ "${1:-}" =~ ^[a-z0-9]{9}$ && "${2:-}" =~ ^[a-z][a-z0-9-]{2,23}$ && "${3:-}" =~ ^[A-Za-z\ ]{1,30}$ ]] || { echo 'Use: ./feature.sh <public id> <address> <Name>' >&2; exit 1; }
export CLOUDFLARE_ACCOUNT_ID=400d816fdb1a5f1ac541f7001ab7047a WRANGLER_SEND_METRICS=false
wrangler d1 execute island-365 "${4:---remote}" --yes --command "UPDATE islands SET slug='$2', name='$3', open=1 WHERE id='$1'"
