# 📱 Building RAIDMaster Android APK

This guide provides step-by-step instructions to build the RAIDMaster Android APK from source.

## Prerequisites

Before building the APK, ensure you have:

- **Node.js 18+** installed ([Download](https://nodejs.org/))
- **Git** installed ([Download](https://git-scm.com/))
- **Android Studio** ([Download](https://developer.android.com/studio))
- **Java JDK 17** (usually comes with Android Studio)
- At least **8GB RAM** recommended
- **10GB free disk space** for Android SDK and build files

## 🚀 Quick Build Steps

### Step 1: Clone the Repository

```bash
git clone https://github.com/k6subramaniam/RAIDMaster-App.git
cd RAIDMaster-App/raidmaster
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Build the Web Application

```bash
npm run build
```

### Step 4: Add Android Platform

```bash
npx cap add android
```

### Step 5: Sync with Capacitor

```bash
npx cap sync android
```

### Step 6: Build APK

#### Option A: Using Android Studio (Recommended)

1. Open Android Studio
2. Click **File → Open**
3. Navigate to `RAIDMaster-App/raidmaster/android` folder
4. Click **OK** and wait for the project to sync
5. Once synced, click **Build → Build Bundle(s) / APK(s) → Build APK(s)**
6. Wait for the build to complete (2-5 minutes)
7. Click **locate** in the notification to find your APK

The APK will be at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

#### Option B: Command Line Build

If you have Android SDK installed and configured:

```bash
cd android
./gradlew assembleDebug
```

The APK will be generated at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

## 📦 Building Release APK (Signed)

### 1. Generate Signing Key

```bash
cd android/app
keytool -genkey -v -keystore raidmaster-release.keystore -alias raidmaster -keyalg RSA -keysize 2048 -validity 10000
```

### 2. Configure Signing in Android Studio

1. In Android Studio, go to **Build → Generate Signed Bundle / APK**
2. Select **APK** and click **Next**
3. Click **Create new** for Key store path
4. Fill in the key store information
5. Click **OK** and then **Next**
6. Select **release** build variant
7. Click **Finish**

### 3. Or Build via Command Line

Create `android/keystore.properties`:
```properties
storePassword=your_store_password
keyPassword=your_key_password
keyAlias=raidmaster
storeFile=../app/raidmaster-release.keystore
```

Then build:
```bash
cd android
./gradlew assembleRelease
```

## 🔧 Troubleshooting

### Error: "SDK location not found"

Create `android/local.properties`:
```properties
sdk.dir=/path/to/your/Android/Sdk
```

Common paths:
- **Windows**: `C:\\Users\\[username]\\AppData\\Local\\Android\\Sdk`
- **macOS**: `/Users/[username]/Library/Android/sdk`
- **Linux**: `/home/[username]/Android/Sdk`

### Error: "Capacitor not found"

```bash
npm install @capacitor/core @capacitor/android @capacitor/cli
```

### Error: "Build failed"

1. Clean the project:
```bash
cd android
./gradlew clean
```

2. Rebuild:
```bash
./gradlew assembleDebug
```

### Android Studio Sync Issues

1. File → Invalidate Caches and Restart
2. Build → Clean Project
3. Build → Rebuild Project

## 📲 Installing the APK

### On Your Android Device

1. **Enable Developer Options**:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times

2. **Enable Unknown Sources**:
   - Settings → Security → Install unknown apps
   - Enable for your file manager or Chrome

3. **Transfer and Install**:
   - Transfer the APK to your device (via USB, email, or cloud)
   - Open the APK file
   - Tap "Install"

### Using ADB (Android Debug Bridge)

```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

## 🎨 Customization

### Change App Name
Edit `android/app/src/main/res/values/strings.xml`:
```xml
<string name="app_name">Your App Name</string>
```

### Change App Icon
Replace these files in `android/app/src/main/res/`:
- `mipmap-hdpi/ic_launcher.png` (72x72)
- `mipmap-mdpi/ic_launcher.png` (48x48)
- `mipmap-xhdpi/ic_launcher.png` (96x96)
- `mipmap-xxhdpi/ic_launcher.png` (144x144)
- `mipmap-xxxhdpi/ic_launcher.png` (192x192)

### Change Package Name
1. Edit `capacitor.config.json`:
```json
{
  "appId": "com.yourcompany.yourapp"
}
```

2. Run sync:
```bash
npx cap sync android
```

## 📊 APK Details

- **Minimum Android Version**: 7.0 (API 24)
- **Target Android Version**: 14.0 (API 34)
- **Recommended**: Android 13+ for best experience
- **APK Size**: ~15-20 MB (debug), ~10-15 MB (release)
- **Permissions Required**: Internet, Storage (for PDF export)

## 🔗 Useful Links

- [Android Studio Download](https://developer.android.com/studio)
- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Developer Guide](https://developer.android.com/guide)

## 💡 Tips

- Use **release build** for production deployment
- Test on multiple Android versions before distribution
- Consider using [App Bundle (.aab)](https://developer.android.com/guide/app-bundle) for Play Store distribution
- Keep your signing key secure and backed up

## 📞 Support

If you encounter issues:
1. Check the [Issues](https://github.com/k6subramaniam/RAIDMaster-App/issues) page
2. Create a new issue with:
   - Error message/screenshot
   - Steps to reproduce
   - Your environment (OS, Node version, Android Studio version)

---

**Happy Building! 🚀**