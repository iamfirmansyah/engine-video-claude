#!/usr/bin/env bash
# Uji satu gaya: putar naskah contoh kit, snapshot 2 frame per adegan, simpan contact sheet.
#   bash uji.sh <slug> [folder keluaran]
set -e
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
ENG="$SKILL/engine"
OUT="${2:-$ENG/.uji/$1}"
AT=$(node "$SKILL/alat/sinkron.mjs" "$ENG" --uji "$1" | grep '^AT ' | cut -c4-)
npx --yes hyperframes@0.8.203 snapshot --at "$AT" --no-end --timeout 180000 -o "$OUT" "$ENG" 2>&1 | grep -iE "error|fail|saved" | head -5
PY=python; command -v python >/dev/null || PY=python3
"$PY" -I "$SKILL/alat/lembar.py" "$OUT"
