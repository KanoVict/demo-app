#!/usr/bin/env bash
# 本地构建 Android APK（需自行安装 Android SDK / JDK 17，见 README）
set -euo pipefail
cd "$(dirname "$0")/.."

echo "==> 1/4 安装依赖"
pnpm install --frozen-lockfile

echo "==> 2/4 构建前端"
pnpm run build

echo "==> 3/4 同步到 Android 平台"
npx cap add android
npx cap sync android

echo "==> 4/4 编译 Debug APK"
cd android
./gradlew assembleDebug --no-daemon
cd ..

echo
echo "APK 产物：android/app/build/outputs/apk/debug/app-debug.apk"
