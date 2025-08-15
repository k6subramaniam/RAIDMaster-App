#!/bin/bash

# Build script for RAIDMaster Android APK

cd /home/user/webapp/raidmaster

# Build the web app
echo "Building web app..."
npm run build

# Add Android platform if not exists
if [ ! -d "android" ]; then
  echo "Adding Android platform..."
  npx cap add android
fi

# Copy web assets to native project
echo "Syncing with Capacitor..."
npx cap sync android

# Build the APK
echo "Building APK..."
cd android
./gradlew assembleDebug

# Copy APK to output directory
echo "Copying APK to output..."
mkdir -p ../dist/apk
cp app/build/outputs/apk/debug/app-debug.apk ../dist/apk/RAIDMaster.apk

echo "Build complete! APK available at dist/apk/RAIDMaster.apk"