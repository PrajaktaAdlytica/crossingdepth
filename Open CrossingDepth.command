#!/bin/zsh
set -eu
cd "$(dirname "$0")"
port=4186
if curl -fsS "http://127.0.0.1:$port/" 2>/dev/null | /usr/bin/grep -q 'CrossingDepth'; then
 open "http://127.0.0.1:$port/"
 exit 0
fi
if ! command -v npm >/dev/null; then print "Install Node.js 22.12+ to run this project."; read -k 1; exit 1; fi
[[ -d node_modules ]] || npm ci
npm run build
npm run preview -- --port "$port" --open
