# RAIDMaster - Android APK Application

Professional RAID (Risks, Actions, Issues, Decisions) Management System for Android 13+

## 🔗 GitHub Repository

**Repository URL**: https://github.com/k6subramaniam/RAIDMaster-App

## 🚀 Quick Start - Build APK

### Clone and Build

```bash
# Clone the repository
git clone https://github.com/k6subramaniam/RAIDMaster-App.git
cd RAIDMaster-App/raidmaster

# Install dependencies
npm install

# Build and prepare for Android
npm run build
npx cap add android
npx cap sync android

# Open in Android Studio to build APK
# Or use: cd android && ./gradlew assembleDebug
```

The APK will be generated at: `android/app/build/outputs/apk/debug/app-debug.apk`

## 📱 Features

- **RAID Management**: Complete lifecycle management of Risks, Actions, Issues, and Decisions
- **Assessment Calculator**: Advanced risk scoring with 9 impact categories
- **Priority-Based Governance**: Automated escalation and response guidelines
- **Dashboard Analytics**: Real-time statistics and filtering
- **PDF Reports**: Export professional reports for stakeholders
- **Offline Support**: Full PWA capabilities
- **Android 13+ Compatible**: Optimized for modern Android devices

## 📦 Project Structure

```
RAIDMaster-App/
└── raidmaster/                # Main application directory
    ├── src/                   # Source code
    │   ├── components/        # React components
    │   ├── store/            # State management
    │   ├── types/            # TypeScript definitions
    │   └── lib/              # Utilities
    ├── public/               # Static assets
    ├── android/              # Android project (generated)
    ├── build-apk.sh         # Automated build script
    └── BUILD_APK.md         # Detailed build instructions
```

## 🛠️ Building the APK

### Option 1: Automated Script (Easiest)

```bash
cd raidmaster
./build-apk.sh
```

### Option 2: Manual Build with Android Studio

1. Install [Android Studio](https://developer.android.com/studio)
2. Open the `android` folder in Android Studio
3. Build → Build Bundle(s) / APK(s) → Build APK(s)

### Option 3: Command Line (Requires Android SDK)

```bash
cd raidmaster
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

## 📲 Installation

1. **Enable Unknown Sources** on your Android device:
   - Settings → Security → Install unknown apps
   - Enable for your file manager

2. **Transfer the APK** to your device

3. **Install** by opening the APK file

## 🔧 Requirements

- **Development**:
  - Node.js 18+
  - Android Studio (for APK generation)
  - 8GB RAM recommended
  
- **Android Device**:
  - Android 13+ (API 33+)
  - 50MB storage
  - 2GB RAM minimum

## 📄 Documentation

- [BUILD_APK.md](raidmaster/BUILD_APK.md) - Detailed APK build instructions
- [README.md](raidmaster/README.md) - Application documentation

## 🌐 Live Demo

Try the web version: https://5173-iwykuugl8arl2kh45vu24-6532622b.e2b.dev

## 📸 Screenshots

The application features:
- Dashboard with RAID item cards
- Assessment calculator with sliders
- Detailed item views
- Governance standards page
- PDF export functionality

## 🤝 Contributing

Feel free to fork the repository and submit pull requests.

## 📝 License

This project is available for professional RAID management purposes.

## 🆘 Support

For issues or questions:
- Open an issue on [GitHub](https://github.com/k6subramaniam/RAIDMaster-App/issues)
- Check the [BUILD_APK.md](raidmaster/BUILD_APK.md) for troubleshooting

---

**Repository**: https://github.com/k6subramaniam/RAIDMaster-App  
**Version**: 1.0.0  
**Android Compatibility**: 13+ (API 33+)