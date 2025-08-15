# RAIDMaster Build Instructions

## 🚀 Quick Build

### Option 1: Automated Script (Recommended)
```bash
# Make the script executable
chmod +x build-apk.sh

# Run the build script
./build-apk.sh
```

### Option 2: Manual Build
```bash
# 1. Install dependencies
npm install

# 2. Build web app
npm run build

# 3. Sync with Capacitor
npx cap sync android

# 4. Build APK
cd android
chmod +x ./gradlew
./gradlew assembleDebug

# 5. Find APK at:
# android/app/build/outputs/apk/debug/app-debug.apk
```

## 📱 APK Output Locations

- **Debug APK**: `android/app/build/outputs/apk/debug/app-debug.apk`
- **Release APK**: `android/app/build/outputs/apk/release/app-release-unsigned.apk`

## 🔧 Prerequisites

### Required Software
1. **Node.js 18+**: [Download](https://nodejs.org/)
2. **Java JDK 17**: [Download](https://adoptium.net/)
3. **Android SDK**: Via [Android Studio](https://developer.android.com/studio) or standalone

### Environment Setup
```bash
# Set JAVA_HOME (example for macOS/Linux)
export JAVA_HOME=/path/to/java/home
export PATH=$JAVA_HOME/bin:$PATH

# Set ANDROID_HOME (example)
export ANDROID_HOME=$HOME/Library/Android/sdk  # macOS
export ANDROID_HOME=$HOME/Android/Sdk           # Linux
export PATH=$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools:$PATH
```

## 🏗️ Build Types

### Debug Build (Development)
- For testing and development
- Includes debugging information
- Not optimized for size
- Can be installed directly without signing

```bash
cd android && ./gradlew assembleDebug
```

### Release Build (Production)
- Optimized and minified
- Requires signing for distribution
- Smaller file size
- Better performance

```bash
cd android && ./gradlew assembleRelease
```

## 🔐 Signing the APK (for Release)

### Generate Keystore
```bash
keytool -genkey -v -keystore raidmaster-release.keystore \
  -alias raidmaster -keyalg RSA -keysize 2048 -validity 10000
```

### Sign the APK
```bash
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
  -keystore raidmaster-release.keystore \
  app-release-unsigned.apk raidmaster
```

### Optimize with zipalign
```bash
zipalign -v 4 app-release-unsigned.apk RAIDMaster-release.apk
```

## 🐛 Troubleshooting

### Common Issues and Solutions

#### 1. Gradle Build Fails
```bash
# Clean and rebuild
cd android
./gradlew clean
./gradlew assembleDebug
```

#### 2. Capacitor Sync Issues
```bash
# Remove and re-add Android platform
rm -rf android
npx cap add android
npx cap sync android
```

#### 3. Node Modules Issues
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

#### 4. Java Version Mismatch
```bash
# Check Java version
java -version
# Should be Java 17 or higher

# If wrong version, update JAVA_HOME
export JAVA_HOME=/path/to/java17
```

#### 5. Android SDK Not Found
```bash
# Install Android SDK via Android Studio or:
# For macOS with Homebrew
brew install --cask android-sdk

# For Linux
sudo apt-get install android-sdk
```

## 📦 GitHub Actions CI/CD

### Setup Automated Builds
1. Copy `build-apk.yml` to `.github/workflows/build-apk.yml`
2. Commit and push to GitHub
3. APK will be built automatically on each push

### Manual Trigger
1. Go to Actions tab in GitHub
2. Select "Build Android APK" workflow
3. Click "Run workflow"
4. Choose build type (debug/release)

## 📲 Installation on Android Device

### Enable Developer Options
1. Go to Settings → About Phone
2. Tap "Build Number" 7 times
3. Go back to Settings → Developer Options
4. Enable "USB Debugging"

### Install via ADB
```bash
# Connect device via USB
adb devices

# Install APK
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

### Install Manually
1. Transfer APK to device
2. Open file manager
3. Navigate to APK file
4. Tap to install
5. Enable "Install from unknown sources" if prompted

## 🔄 Updating the App

### Version Bumping
Edit `android/app/build.gradle`:
```gradle
versionCode 2      // Increment for each release
versionName "1.0.1" // User-visible version
```

### Update Web Content
```bash
# Make changes to React app
npm run build
npx cap sync android
# Rebuild APK
```

## 📊 Build Optimization

### Reduce APK Size
1. Enable ProGuard in `android/app/build.gradle`:
```gradle
buildTypes {
    release {
        minifyEnabled true
        shrinkResources true
        proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
    }
}
```

2. Use App Bundle format:
```bash
./gradlew bundleRelease
```

### Performance Optimization
- Enable R8 compiler
- Use vector drawables
- Optimize images with WebP
- Enable multidex if needed

## 🎯 Production Checklist

- [ ] Update version number
- [ ] Test on multiple devices
- [ ] Check permissions in AndroidManifest.xml
- [ ] Generate signed APK
- [ ] Test signed APK
- [ ] Create release notes
- [ ] Tag release in Git
- [ ] Upload to distribution platform

## 📚 Additional Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Developer Guide](https://developer.android.com/guide)
- [Gradle Build Documentation](https://docs.gradle.org/current/userguide/userguide.html)

## 🆘 Support

If you encounter issues not covered here:
1. Check the [GitHub Issues](https://github.com/k6subramaniam/RAIDMaster-App/issues)
2. Review the error logs: `./gradlew assembleDebug --stacktrace`
3. Create a new issue with detailed error information