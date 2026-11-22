#!/bin/bash
# usage: colab.sh GHTOKEN COMP IDX START END
set -x
GH=$1; COMP=$2; I=$3; S=$4; E=$5
cd /content; rm -rf p; git clone --depth 1 https://x-access-token:$GH@github.com/itsrahul0223/orbis-render p
cd p
which node || (curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && apt-get install -y nodejs)
apt-get install -y libnss3 libdbus-1-3 libatk1.0-0 libgbm-dev libasound2 libxrandr2 libxkbcommon-dev libxfixes3 libxcomposite1 libxdamage1 libatk-bridge2.0-0 libpango-1.0-0 libcairo2 libcups2 ffmpeg >/dev/null 2>&1 || true
npm ci --no-audit --no-fund 2>&1 | tail -2
npx remotion render $COMP /content/chunk-$I.mp4 --frames=$S-$E --concurrency=2 --crf=20 --pixel-format=yuv420p --gl=angle
mkdir -p /content/up && cd /content/up && rm -rf r && git clone --depth 1 https://x-access-token:$GH@github.com/itsrahul0223/orbis-render r && cd r
git checkout -B chunks-$I && cp /content/chunk-$I.mp4 . && git add chunk-$I.mp4 && git -c user.name=c -c user.email=c@c commit -qm chunk$I && git push -f origin chunks-$I
echo COLAB_DONE
