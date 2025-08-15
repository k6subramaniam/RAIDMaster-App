#!/bin/bash

# RAIDMaster Android APK Build Script
# This script generates an Android APK from the PWA

echo "🚀 Starting RAIDMaster Android APK build process..."

# Build the web application
echo "📦 Building web application..."
npm run build

# Add Android platform if not exists
if [ ! -d "android" ]; then
    echo "📱 Adding Android platform..."
    npx cap add android
fi

# Sync the web build with Capacitor
echo "🔄 Syncing with Capacitor..."
npx cap sync android

# Create the Android project files if needed
echo "📝 Updating Android configuration..."
cat > android-config.json << EOF
{
  "applicationId": "com.raidmaster.app",
  "applicationName": "RAIDMaster",
  "versionCode": 1,
  "versionName": "1.0.0",
  "minSdkVersion": 24,
  "targetSdkVersion": 34,
  "compileSdkVersion": 34
}
EOF

echo "🔨 Building APK..."
echo "Note: For actual APK generation, you'll need Android Studio installed."
echo "The project is ready for import into Android Studio at: ./android"

echo "✅ Android project setup complete!"
echo ""
echo "To generate APK:"
echo "1. Install Android Studio"
echo "2. Open the ./android folder in Android Studio"
echo "3. Build > Build Bundle(s) / APK(s) > Build APK(s)"
echo "4. The APK will be in android/app/build/outputs/apk/"
echo ""
echo "Or use command line (requires Android SDK):"
echo "cd android && ./gradlew assembleDebug"