#!/bin/bash
# sheet.sh <outfile> <cardId...>  -> contact sheet for visual QA
set -e
out=$1; shift
rm -rf /tmp/th && mkdir -p /tmp/th
files=()
for cid in "$@"; do
  src=$(python3 -c "import json;print(json.load(open('tools/art-manifest.json'))['$cid']['src'])")
  convert "$src" -auto-orient -strip -resize 240x320^ -gravity center -extent 240x320 \
    -bordercolor '#333' -border 2 -gravity north -pointsize 15 -fill white -undercolor '#000000AA' \
    -font DejaVu-Sans -annotate +0+2 " $cid " /tmp/th/$cid.jpg
  files+=(/tmp/th/$cid.jpg)
done
n=$(( ${#files[@]} ))
montage "${files[@]}" -tile "4x" -geometry +5+5 -background '#222' "$out"
echo "$n images -> $out"
