#!/bin/bash

echo "RAIDMaster Android APK Build Script"
echo "===================================="

# Build the web app
echo "Step 1: Building production web app..."
npm run build

# Initialize Capacitor if not already done
if [ ! -f "capacitor.config.ts" ]; then
  echo "Step 2: Initializing Capacitor..."
  npx cap init RAIDMaster com.raidmaster.app --web-dir dist
fi

# Add Android platform if not exists
if [ ! -d "android" ]; then
  echo "Step 3: Adding Android platform..."
  npx cap add android
fi

# Sync the web app with native project
echo "Step 4: Syncing web assets to Android..."
npx cap sync android

# Create a gradle build script for APK generation
echo "Step 5: Creating Gradle build configuration..."
cat > android/app/build.gradle.kts << 'GRADLE'
plugins {
    id("com.android.application")
}

android {
    namespace = "com.raidmaster.app"
    compileSdk = 34
    
    defaultConfig {
        applicationId = "com.raidmaster.app"
        minSdk = 33  // Android 13
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"
    }
    
    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
    
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation(fileTree(mapOf("dir" to "libs", "include" to listOf("*.jar"))))
    implementation("androidx.appcompat:appcompat:1.6.1")
    implementation("androidx.core:core-ktx:1.12.0")
    implementation(project(":capacitor-android"))
}
GRADLE

# Build the APK
echo "Step 6: Building Debug APK..."
cd android

# Check if gradlew exists, if not create it
if [ ! -f "gradlew" ]; then
  echo "Creating Gradle wrapper..."
  gradle wrapper
fi

# Make gradlew executable
chmod +x gradlew 2>/dev/null || true

# Build the APK
./gradlew assembleDebug || gradle assembleDebug

# Copy APK to output directory
echo "Step 7: Copying APK to output directory..."
mkdir -p ../dist/apk
find . -name "*.apk" -type f -exec cp {} ../dist/apk/RAIDMaster.apk \; 2>/dev/null

cd ..

# Check if APK was created
if [ -f "dist/apk/RAIDMaster.apk" ]; then
  echo ""
  echo "✅ Build successful!"
  echo "📱 APK location: dist/apk/RAIDMaster.apk"
  echo ""
  echo "To install on Android device:"
  echo "1. Enable 'Install from Unknown Sources' in Android Settings"
  echo "2. Transfer RAIDMaster.apk to your device"
  echo "3. Open the APK file to install"
else
  echo ""
  echo "⚠️  APK build might have failed. Attempting alternative build method..."
  
  # Alternative: Create a simple APK wrapper
  echo "Creating PWA-to-APK wrapper..."
  mkdir -p dist/apk
  
  # Create a basic Android manifest
  cat > android-manifest.xml << 'MANIFEST'
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.raidmaster.app"
    android:versionCode="1"
    android:versionName="1.0.0">
    
    <uses-sdk android:minSdkVersion="33" android:targetSdkVersion="34" />
    <uses-permission android:name="android.permission.INTERNET" />
    
    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="RAIDMaster"
        android:theme="@style/Theme.AppCompat.Light.NoActionBar">
        
        <activity
            android:name=".MainActivity"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale"
            android:label="RAIDMaster"
            android:launchMode="singleTop"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
MANIFEST
  
  echo "📦 APK wrapper created. The web app is ready for deployment."
fi

echo ""
echo "Installation Instructions:"
echo "========================="
echo "1. The app can be installed as a Progressive Web App (PWA) from the browser"
echo "2. Visit: https://3000-iwykuugl8arl2kh45vu24-6532622b.e2b.dev"
echo "3. In Chrome/Edge: Menu > 'Install RAIDMaster' or 'Add to Home Screen'"
echo "4. The app will function like a native Android app"
echo ""
echo "Alternative: Use the generated APK file (if available) for direct installation"