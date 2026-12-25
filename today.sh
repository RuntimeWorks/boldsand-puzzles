#!/bin/sh
# Copies the Pinterest feed of the day over site/pins.xml. An optional date (YYYY-MM-DD) is for testing.
set -eu
cd "$(dirname "$0")"
day() { date -u -d "$1" +%s 2>/dev/null || date -j -u -f "%Y-%m-%d %H:%M:%S" "$1 00:00:00" +%s; }
n=1
[ -f FIRST-DAY ] && n=$(( ( $(day "${1:-$(date -u +%Y-%m-%d)}") - $(day "$(cat FIRST-DAY)") ) / 86400 + 1 ))
last=$(sed 's/^0*//' feeds/last)
[ "$n" -lt 1 ] && n=1
[ "$n" -gt "$last" ] && n=$last
cp "feeds/$(printf %03d "$n").xml" site/pins.xml
echo "feed of day $n"
