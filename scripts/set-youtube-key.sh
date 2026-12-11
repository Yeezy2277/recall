#!/bin/bash
# Writes YOUTUBE_API_KEY (YouTube Data API v3, for `npm run find:videos`) into
# Recall's .env: the main checkout's, and this worktree's when run from one.
# The key is read with hidden input and never printed or logged.
set -euo pipefail
cd "$(dirname "$0")/.."

read -r -s -p "YouTube Data API key (input hidden): " KEY; echo
KEY="$(printf '%s' "$KEY" | tr -d '[:space:]')"
# Google API keys are 39 characters starting with AIza.
if ! [[ "$KEY" =~ ^AIza[0-9A-Za-z_-]{35}$ ]]; then
  echo "That doesn't look like a Google API key (expected AIza…, 39 characters). Nothing written."
  exit 1
fi

MAIN="$(cd "$(git rev-parse --git-common-dir)/.." && pwd)"
HERE="$(pwd)"
TARGETS=("$MAIN/.env")
[ "$HERE" != "$MAIN" ] && TARGETS+=("$HERE/.env")

for f in "${TARGETS[@]}"; do
  KEY="$KEY" FILE="$f" python3 - <<'PY'
import os, re
path, key = os.environ["FILE"], os.environ["KEY"]
lines = open(path).read().splitlines() if os.path.exists(path) else []
lines = [l for l in lines if not re.match(r"^YOUTUBE_API_KEY=", l)]
lines.append(f'YOUTUBE_API_KEY="{key}"')
open(path, "w").write("\n".join(lines) + "\n")
os.chmod(path, 0o600)
print("updated", path)
PY
  (cd "$(dirname "$f")" && git check-ignore -q .env && echo "$f is git-ignored ✓") || echo "WARNING: $f is NOT git-ignored"
done
unset KEY
