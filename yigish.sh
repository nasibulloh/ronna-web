#!/bin/sh
# builds the site into site-<time>/ronna-web, the way GitHub Pages serves it at /ronna-web/
set -e
npm run build --silent -w ronna-sayt
OUT="site-$(date +%m%d-%H%M%S)"; W="$OUT/ronna-web"; mkdir -p "$W"
cp -R sayt/dist/. "$W/"
# the dust signs for the service pages, one file with only the parts of three they use
node_modules/.bin/rolldown sayt/src/page/timsol.js --file "$W/xizmat/timsol.js" --format esm --minify --platform browser >/dev/null
echo "$OUT" > .oxirgi
