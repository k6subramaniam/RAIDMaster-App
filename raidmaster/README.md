# RAIDMaster - Professional RAID Management System

## 📱 Android APK for Sideloading

RAIDMaster is a professional-grade program management tool designed to streamline the identification, assessment, and management of Risks, Actions, Issues, and Decisions (RAID).

### ✨ Features

- **Comprehensive RAID Management**: Create, track, and manage all RAID items in one centralized system
- **Intelligent Assessment Calculator**: Calculate risk levels based on probability and multi-factor severity analysis
- **Priority-Based Governance**: Automated governance guidance based on calculated priority levels
- **Advanced Filtering & Search**: Quickly find and organize RAID items
- **PDF Report Generation**: Export professional reports for stakeholder meetings
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Offline Support**: Full PWA capabilities for offline access

### 📲 Installation Methods

#### Method 1: Web App (Recommended for Testing)
Access the live application at: https://3000-iwykuugl8arl2kh45vu24-6532622b.e2b.dev

#### Method 2: Install as PWA on Android
1. Open Chrome on your Android device
2. Navigate to the web app URL
3. Tap the menu (three dots) → "Add to Home screen"
4. The app will install as a PWA with offline capabilities

#### Method 3: Sideload APK (Android 13+)
1. Download the APK file from the releases section
2. On your Android device:
   - Go to Settings → Security → Install unknown apps
   - Enable Chrome/Files to install apps
3. Open the downloaded APK file
4. Follow the installation prompts

### 🛠️ Building the APK

#### Prerequisites
- Node.js 18+ installed
- Android Studio (for APK generation)
- Android SDK (API level 34)

#### Build Steps

1. **Clone and Install Dependencies**
```bash
git clone [repository-url]
cd raidmaster
npm install
```

2. **Build the Web Application**
```bash
npm run build
```

3. **Generate Android Project**
```bash
npx cap add android
npx cap sync android
```

4. **Build APK using Android Studio**
- Open Android Studio
- File → Open → Select the `android` folder
- Build → Build Bundle(s) / APK(s) → Build APK(s)
- APK will be in: `android/app/build/outputs/apk/debug/`

5. **Or Build via Command Line**
```bash
cd android
./gradlew assembleDebug
```

The debug APK will be located at:
`android/app/build/outputs/apk/debug/app-debug.apk`

### 📋 System Requirements

- **Android Version**: 13.0 (API level 33) or higher
- **RAM**: Minimum 2GB recommended
- **Storage**: ~50MB for app installation
- **Network**: Required for initial setup, optional for offline use

### 🎯 Key Features

#### RAID Item Management
- Create new RAID items with comprehensive details
- Auto-generated unique IDs (R-001, A-001, I-001, D-001)
- Track owner, workstream, status, and response type
- Complete audit trail and history tracking

#### Assessment Calculator
- **Probability Scale**: 1-5 (Rare to Almost Certain)
- **Impact Categories**:
  - Budget
  - Schedule
  - Benefits
  - Scope
  - Customer Experience
  - Systems
  - Regulatory
  - Brand
  - Health & Safety
- **Automatic Priority Calculation**:
  - Low (1-4)
  - Medium-Low (5-9)
  - Medium-High (10-14)
  - High (15-20)
  - Critical (21-25)

#### Governance Standards
Each priority level has defined:
- Decision Authority
- Response Timeline
- Escalation Path
- Required Communications

### 🔒 Privacy & Security

- All data is stored locally on your device
- No external servers or cloud storage required
- Complete data ownership and control
- Offline-first architecture

### 🐛 Troubleshooting

#### APK Won't Install
- Ensure "Install unknown apps" is enabled for your file manager
- Check that your device runs Android 13 or higher
- Try downloading the APK again

#### App Crashes on Launch
- Clear app cache and data
- Reinstall the application
- Ensure sufficient storage space

### 📝 License

This application is provided as-is for professional RAID management purposes.

### 🤝 Support

For issues, feature requests, or questions, please contact the development team.

---

**Version**: 1.0.0  
**Build Date**: 2025-08-15  
**Compatibility**: Android 13+ (API 33+)