#!/bin/sh
# builds the site the way GitHub Pages serves it: / opens /iplar-ronna-yangi/, beside it its service pages and the business cards
set -e
npm run build --silent -w ronna-iplar-ronna-yangi
OUT="site-$(date +%m%d-%H%M%S)"; W="$OUT/ronna-web"; mkdir -p "$W/iplar-ronna-yangi"
cp -R apps/iplar-ronna-yangi/dist/. "$W/iplar-ronna-yangi/"
cp -R eski/. "$W/"
sh bosh-manzil.sh "$W"
echo "$OUT" > .oxirgi
