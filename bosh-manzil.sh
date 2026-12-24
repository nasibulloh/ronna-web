#!/bin/sh
# the owner's choice (2026-12-24): the main address opens the new Iplar Ronna with the latest services. $1 = built ronna-web folder
set -e
printf 'User-agent: *\nDisallow: /\n' > "$1/robots.txt"
cat > "$1/index.html" <<'H'
<!DOCTYPE html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0B0B0C"><title>Ronna</title>
<script>location.replace('iplar-ronna-yangi/'+location.search+location.hash)</script><meta http-equiv="refresh" content="1;url=iplar-ronna-yangi/"><style>body{background:#0B0B0C;color:#fff}a{color:#fff}</style></head>
<body><noscript><a href="iplar-ronna-yangi/">Ronna</a></noscript></body></html>
H
# the earlier address of the same site
mkdir -p "$1/iplar-ronna"; sed "s#'iplar-ronna-yangi/'#'../iplar-ronna-yangi/'#;s#url=iplar#url=../iplar#;s#href=\"iplar#href=\"../iplar#" "$1/index.html" > "$1/iplar-ronna/index.html"
