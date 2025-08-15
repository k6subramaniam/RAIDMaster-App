#!/bin/bash

# RAIDMaster APK Build Script
# Automated build process for generating Android APK

set -e  # Exit on error

echo "╔══════════════════════════════════════════════════════════╗"
echo "║          RAIDMaster Android APK Builder                   ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
echo "🔍 Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi
echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"

# Check npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm found: $(npm --version)${NC}"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Build the web app
echo ""
echo "🔨 Building web application..."
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build failed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Web build completed${NC}"

# Check if Capacitor is installed
if ! npm list @capacitor/core &> /dev/null; then
    echo ""
    echo "📱 Installing Capacitor..."
    npm install @capacitor/core @capacitor/android @capacitor/cli
fi

# Add Android platform if not exists
if [ ! -d "android" ]; then
    echo ""
    echo "📱 Adding Android platform..."
    npx cap add android
else
    echo -e "${YELLOW}ℹ Android platform already exists${NC}"
fi

# Sync with Capacitor
echo ""
echo "🔄 Syncing with Capacitor..."
npx cap sync android

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Capacitor sync failed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Capacitor sync completed${NC}"

# Check for Android SDK
echo ""
echo "🔍 Checking for Android SDK..."

if [ -n "$ANDROID_HOME" ]; then
    echo -e "${GREEN}✓ Android SDK found at: $ANDROID_HOME${NC}"
    
    # Try to build with Gradle if SDK is available
    echo ""
    echo "🚀 Attempting to build APK..."
    
    cd android
    
    if [ -f "./gradlew" ]; then
        chmod +x ./gradlew
        
        echo "📲 Building debug APK..."
        ./gradlew assembleDebug
        
        if [ $? -eq 0 ]; then
            APK_PATH="app/build/outputs/apk/debug/app-debug.apk"
            if [ -f "$APK_PATH" ]; then
                APK_SIZE=$(du -h "$APK_PATH" | cut -f1)
                echo ""
                echo "╔══════════════════════════════════════════════════════════╗"
                echo "║                  BUILD SUCCESSFUL! 🎉                     ║"
                echo "╚══════════════════════════════════════════════════════════╝"
                echo ""
                echo -e "${GREEN}✅ APK generated successfully!${NC}"
                echo "📍 Location: android/$APK_PATH"
                echo "📊 Size: $APK_SIZE"
                echo ""
                echo "📲 To install on your device:"
                echo "   adb install android/$APK_PATH"
                echo ""
                echo "Or transfer the APK file to your device and install manually."
            fi
        else
            echo -e "${YELLOW}⚠ Gradle build failed. Please use Android Studio to build the APK.${NC}"
        fi
    else
        echo -e "${YELLOW}⚠ Gradle wrapper not found. Please use Android Studio to build the APK.${NC}"
    fi
    
    cd ..
else
    echo -e "${YELLOW}⚠ Android SDK not found${NC}"
    echo ""
    echo "📋 Next steps to build APK:"
    echo "1. Install Android Studio from https://developer.android.com/studio"
    echo "2. Open Android Studio"
    echo "3. Open the 'android' folder in this project"
    echo "4. Build → Build Bundle(s) / APK(s) → Build APK(s)"
    echo ""
    echo "The Android project is ready at: ./android"
fi

echo ""
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "📱 Project Information:"
echo "   • App Name: RAIDMaster"
echo "   • Package: com.raidmaster.app"
echo "   • Min Android: 7.0 (API 24)"
echo "   • Target Android: 14.0 (API 34)"
echo ""

# Create a simple install guide
cat > APK_INSTALL_GUIDE.txt << 'EOF'
RAIDMaster APK Installation Guide
==================================

To install the APK on your Android device:

1. Enable Installation from Unknown Sources:
   • Go to Settings → Security
   • Enable "Unknown sources" or "Install unknown apps"
   • Allow Chrome or your file manager to install apps

2. Transfer the APK to your device:
   • Via USB cable
   • Via email
   • Via cloud storage (Google Drive, Dropbox, etc.)
   • Via direct download

3. Install the APK:
   • Open the APK file on your device
   • Tap "Install"
   • Once installed, tap "Open" to launch

Note: The debug APK is not signed for Play Store distribution.
For production release, generate a signed APK using Android Studio.
EOF

echo "📄 Installation guide saved to: APK_INSTALL_GUIDE.txt"
echo ""
echo "✨ Build process complete!"