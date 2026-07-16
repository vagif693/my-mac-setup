#!/bin/bash
idle=$(top -l1 -n0 2>/dev/null | awk '/CPU usage/ {gsub(/%/,""); print $7}')
cpu=$(awk -v i="${idle:-0}" 'BEGIN{ v=100-i; if(v<0)v=0; printf "%d", v+0.5 }')

ram=$(vm_stat | awk '
  /page size of/ {ps=$8}
  /Pages free/ {gsub(/\./,"",$3); f=$3}
  /Pages active/ {gsub(/\./,"",$3); a=$3}
  /Pages inactive/ {gsub(/\./,"",$3); n=$3}
  /Pages speculative/ {gsub(/\./,"",$3); s=$3}
  /Pages wired down/ {gsub(/\./,"",$4); w=$4}
  /occupied by compressor/ {gsub(/\./,"",$5); c=$5}
  END { t=(f+a+n+s+w+c); u=(a+w+c); if(t>0) printf "%d", u*100/t; else print 0 }')

disk=$(df / | tail -1 | awk '{gsub(/%/,""); print $5}')

batt=$(pmset -g batt | grep -Eo '[0-9]+%' | head -1 | tr -d '%')
if pmset -g batt | grep -q 'AC Power'; then charging=true; else charging=false; fi

boot=$(sysctl -n kern.boottime | awk '{print $4}' | tr -d ',')
now=$(date +%s); up=$(( now - boot ))
dd=$(( up/86400 )); hh=$(( (up%86400)/3600 )); mm=$(( (up%3600)/60 ))

printf '{"cpu":%s,"ram":%s,"disk":%s,"batt":%s,"charging":%s,"up":"%dd %dh %dm"}' \
  "${cpu:-0}" "${ram:-0}" "${disk:-0}" "${batt:-0}" "$charging" "$dd" "$hh" "$mm"
