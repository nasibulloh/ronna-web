#!/bin/sh
# builds every app and puts them together the way GitHub Pages serves them: / = list, /<design>/ = one app
set -e
npm run build -w royxat
ls apps | xargs -P 4 -I{} npm run build --silent -w ronna-{}
OUT="site-$(date +%m%d-%H%M%S)"; mkdir -p "$OUT/ronna-web"; cp -R royxat/dist/. "$OUT/ronna-web/"
for a in apps/*/; do n=$(basename "$a"); mkdir -p "$OUT/ronna-web/$n"; cp -R "$a/dist/." "$OUT/ronna-web/$n/"; done
# earlier designs, kept exactly as they were (already built)
cp -R eski/. "$OUT/ronna-web/"
sh bosh-manzil.sh "$OUT/ronna-web"
echo "$OUT" > .oxirgi
