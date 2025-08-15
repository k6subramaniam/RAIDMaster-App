# RAIDMaster - Professional RAID Management System

![RAIDMaster](https://img.shields.io/badge/RAIDMaster-v1.0.0-224292?style=for-the-badge)
![Android](https://img.shields.io/badge/Android-13%2B-42928b?style=for-the-badge&logo=android)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)

## 🚀 Overview

RAIDMaster is a professional-grade mobile application for managing Risks, Assumptions, Issues, and Dependencies (RAID) in project management. Built with React 18, TypeScript, and Capacitor for native Android deployment.

### 🎯 Key Features

- **Full CRUD Operations**: Create, Read, Update, and Delete RAID items with auto-generated IDs
- **Assessment Calculator**: 9 impact categories with sophisticated priority calculation
- **Governance Standards**: Decision authority matrix and escalation paths
- **Multi-Persona Support**: Tailored views for Project Managers, Workstream Leads, and Executives
- **Offline-First**: LocalForage persistence for seamless offline usage
- **Professional Design**: Material Design-inspired UI with custom theme
- **Responsive Layout**: Optimized for phones and tablets

## 🎨 Design System

- **Primary Color**: #224292 (Deep Blue)
- **Background**: #F0F3FA (Light Blue)
- **Accent**: #42928b (Teal)
- **Font**: Inter (Google Fonts)
- **Animations**: Subtle slide-ins and fade effects
- **Theme**: Light mode optimized

## 📱 Live Demo

The development server is currently running at:
**[https://5173-iwykuugl8arl2kh45vu24-6532622b.e2b.dev](https://5173-iwykuugl8arl2kh45vu24-6532622b.e2b.dev)**

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS + Custom CSS
- **State Management**: Zustand
- **Persistence**: LocalForage
- **Native Wrapper**: Capacitor
- **Target Platform**: Android 13+ (API Level 33+)

## 📦 Installation & Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- Android Studio (for APK building)
- Java JDK 17+

### Development Setup

1. Clone the repository:
```bash
git clone https://github.com/k6subramaniam/RAIDMaster-App.git
cd RAIDMaster-App
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open in browser:
```
http://localhost:5173
```

## 📲 Building Android APK

### Automatic Build (via Script)

```bash
# Make script executable
chmod +x build-apk.sh

# Run build script
./build-apk.sh
```

### Manual Build Steps

1. Build the web application:
```bash
npm run build
```

2. Sync with Capacitor:
```bash
npx cap sync android
```

3. Open Android Studio:
```bash
npx cap open android
```

4. In Android Studio:
   - Wait for Gradle sync to complete
   - Select `Build > Build Bundle(s) / APK(s) > Build APK(s)`
   - Find APK at: `android/app/build/outputs/apk/debug/app-debug.apk`

### Command Line Build (Without Android Studio)

```bash
# Navigate to android directory
cd android

# Make gradlew executable
chmod +x ./gradlew

# Build debug APK
./gradlew assembleDebug

# APK location
ls app/build/outputs/apk/debug/app-debug.apk
```

## 🚀 Deployment

### GitHub Actions (Manual Setup Required)

Create `.github/workflows/build-apk.yml`:

```yaml
name: Build Android APK

on:
  push:
    branches: [ master, main ]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
    - run: npm ci
    - run: npm run build
    - uses: actions/setup-java@v4
      with:
        distribution: 'temurin'
        java-version: '17'
    - uses: android-actions/setup-android@v3
    - run: |
        npx cap sync android
        cd android
        chmod +x ./gradlew
        ./gradlew assembleDebug
    - uses: actions/upload-artifact@v4
      with:
        name: raidmaster-debug
        path: android/app/build/outputs/apk/debug/app-debug.apk
```

## 📋 RAID Item Structure

Each RAID item includes:

- **ID**: Auto-generated (R-001, A-001, I-001, D-001)
- **Type**: Risk, Assumption, Issue, Dependency, Action, Decision
- **Title**: Brief description
- **Description**: Detailed explanation
- **Owner**: Responsible person
- **Status**: Open, In Progress, Closed, On Hold
- **Priority**: Calculated based on assessment
- **Assessment**: 
  - Probability (1-10)
  - 9 Impact Categories (1-10 each):
    - Budget Impact
    - Schedule Impact
    - Benefits Realization
    - Scope Impact
    - Customer Experience
    - Systems & Technology
    - Regulatory & Compliance
    - Brand & Reputation
    - Health & Safety
  - RAID Level: Probability × Average Severity

## 🎯 Priority Levels

- **Critical**: RAID Level ≥ 8.0 (Purple)
- **High**: RAID Level ≥ 6.0 (Red)
- **Medium-High**: RAID Level ≥ 4.5 (Orange)
- **Medium-Low**: RAID Level ≥ 3.0 (Yellow)
- **Low**: RAID Level < 3.0 (Green)

## 🔧 Configuration Files

- `capacitor.config.json`: Capacitor configuration
- `tailwind.config.js`: Tailwind CSS theme customization
- `tsconfig.json`: TypeScript configuration
- `vite.config.ts`: Vite build configuration
- `ecosystem.config.cjs`: PM2 process management

## 🐛 Troubleshooting

### Build Issues

If you encounter build errors:

1. Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

2. Clean Android build:
```bash
cd android
./gradlew clean
cd ..
npx cap sync android
```

3. Update Capacitor:
```bash
npm update @capacitor/core @capacitor/android @capacitor/cli
```

### Development Server

If the dev server doesn't start:

```bash
# Kill existing processes
pm2 kill

# Restart with PM2
pm2 start ecosystem.config.cjs
```

## 📝 License

This project is proprietary software. All rights reserved.

## 👥 Contributors

- Lead Developer: [k6subramaniam](https://github.com/k6subramaniam)

## 📞 Support

For issues, questions, or feature requests, please create an issue on [GitHub](https://github.com/k6subramaniam/RAIDMaster-App/issues).

## 🚀 Roadmap

- [ ] AI-powered RAID analysis and recommendations
- [ ] Team collaboration features
- [ ] Export to PDF/Excel reports
- [ ] Dashboard analytics and insights
- [ ] Integration with project management tools
- [ ] iOS support via Capacitor
- [ ] Push notifications for critical items
- [ ] Dark mode support

## 🎉 Acknowledgments

Built with modern web technologies and best practices for enterprise-grade project management.

---

**Version**: 1.0.0  
**Last Updated**: August 2024  
**Status**: Active Development