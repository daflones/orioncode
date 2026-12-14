#!/bin/bash
# usage: shot.sh <WxH> <name> [url-suffix] [scroll]
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
OUT="C:\Users\vanes\OneDrive\Ambiente de Trabalho\orioncode\.shots\$2.png"
"$CHROME" --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --virtual-time-budget=12000 --window-size=$1 --screenshot="$OUT" "http://localhost:5180/$3" 2>/dev/null
echo "saved $2.png"
