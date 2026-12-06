#!/usr/bin/env bash
# Regenera public/og-es.png y public/og-en.png con Chrome sin interfaz.
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
for lang in es en; do
  "$CHROME" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --window-size=1200,630 --virtual-time-budget=3000 \
    --screenshot="public/og-$lang.png" "file://$PWD/scripts/og.html#$lang" 2>/dev/null
done
