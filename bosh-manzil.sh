#!/bin/sh
# the owner's choice (2026-12-24): the main address opens the new Iplar Ronna with the latest services; the list of all designs stays at /hammasi/. $1 = built ronna-web folder
set -e
mkdir -p "$1/hammasi"; sed 's#<head>#<head><base href="/ronna-web/">#' "$1/index.html" > "$1/hammasi/index.html"
cat > "$1/index.html" <<'H'
<!DOCTYPE html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0B0B0C"><title>Ronna</title>
<script>location.replace('iplar-ronna-yangi/'+location.search+location.hash)</script><meta http-equiv="refresh" content="1;url=iplar-ronna-yangi/"><style>body{background:#0B0B0C;color:#fff}a{color:#fff}</style></head>
<body><noscript><a href="iplar-ronna-yangi/">Ronna</a></noscript></body></html>
H
