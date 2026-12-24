#!/bin/sh
# builds the site the way GitHub Pages serves it: / opens /iplar-ronna-yangi/, beside it its service pages and the business cards
set -e
npm run build --silent -w ronna-iplar-ronna-yangi
OUT="site-$(date +%m%d-%H%M%S)"; W="$OUT/ronna-web"; mkdir -p "$W/iplar-ronna-yangi"
cp -R apps/iplar-ronna-yangi/dist/. "$W/iplar-ronna-yangi/"
# the dust signs for the service pages, one file with only the parts of three they use
node_modules/.bin/rolldown apps/iplar-ronna-yangi/src/page/timsol.js --file eski/yangi-xizmat/timsol.js --format esm --minify --platform browser >/dev/null
cp -R eski/aloqa eski/yangi-xizmat "$W/"   # one site only (owner, 2026-12-25): cards and the kit page are in the design system
sh bosh-manzil.sh "$W"
echo "$OUT" > .oxirgi
