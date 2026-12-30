#!/usr/bin/env bash
# Build and publish to Anshul's own Cloudflare account (never another login).
set -euo pipefail
cd "$(dirname "$0")"
unset CLOUDFLARE_API_TOKEN CF_API_TOKEN CLOUDFLARE_API_KEY CF_API_KEY CLOUDFLARE_EMAIL CF_EMAIL CF_ACCOUNT_ID
export CLOUDFLARE_ACCOUNT_ID=400d816fdb1a5f1ac541f7001ab7047a WRANGLER_SEND_METRICS=false
wrangler whoami | grep -q "$CLOUDFLARE_ACCOUNT_ID" || { echo 'Wrong Cloudflare login. Run: wrangler login' >&2; exit 1; }
if grep -q local-only-until-published wrangler.jsonc; then
  find_db() { wrangler d1 list --json | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s.slice(s.indexOf("["))).find(d=>d.name==="island-365")?.uuid??""))'; }
  id=$(find_db); [ -n "$id" ] || { wrangler d1 create island-365 >/dev/null; id=$(find_db); }
  [ -n "$id" ] || { echo 'Could not create the database.' >&2; exit 1; }
  sed -i "s/local-only-until-published/$id/" wrangler.jsonc
fi
npm run -s build
wrangler d1 execute island-365 --remote --yes --file=schema.sql >/dev/null
wrangler deploy
