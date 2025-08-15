# RAIDMaster - Professional RAID Management System

## 📱 Android 13+ Compatible Mobile Application

RAIDMaster is a professional-grade program management tool designed to streamline the identification, assessment, and management of Risks, Actions, Issues, and Decisions (RAID). This mobile-optimized Progressive Web App (PWA) can be installed on Android 13+ devices.

## 🌐 Live Demo

The application is currently running at: **https://3000-iwykuugl8arl2kh45vu24-6532622b.e2b.dev**

## ✨ Features

### Core RAID Management
- **Create & Manage RAID Items**: Comprehensive forms for creating Risks, Actions, Issues, and Decisions
- **Auto-Generated IDs**: Unique identifiers (R-001, A-001, I-001, D-001) auto-increment by type
- **Priority Assessment**: 5-level priority system (Low to Critical) based on probability × severity
- **Dashboard View**: Real-time overview of all RAID items with filtering and sorting
- **Bulk Operations**: Archive or delete multiple items at once

### Assessment Calculator
- **Probability Scoring**: 1-5 scale (Rare to Almost Certain)
- **Severity Matrix**: 9 impact categories:
  - Budget, Schedule, Benefits, Scope
  - Customer Experience, Systems
  - Regulatory, Brand, Health & Safety
- **Automatic Priority Calculation**: RAID Level = Probability × Average Severity
- **Color-Coded Priorities**:
  - 🟢 Low (1-4)
  - 🟡 Medium-Low (5-9)
  - 🟠 Medium-High (10-14)
  - 🔴 High (15-20)
  - 🟣 Critical (21-25)

### Governance Framework
- **Decision Authority Matrix**: Role-based decision making by priority
- **Response Timelines**: From immediate (Critical) to 2 weeks (Low)
- **Escalation Paths**: Clear escalation hierarchy
- **Communication Requirements**: Stakeholder notification by priority level

### AI-Powered Features
- **Text Extraction**: Extract RAID items from unstructured text
- **Duplicate Detection**: Identify similar existing items
- **Smart Suggestions**: AI-recommended assessments and ownership
- **Confidence Scoring**: Reliability indicator for AI suggestions

## 📲 Installation Methods

### Method 1: Progressive Web App (Recommended)

1. Open Chrome or Edge browser on your Android device
2. Navigate to: https://3000-iwykuugl8arl2kh45vu24-6532622b.e2b.dev
3. Tap the menu (⋮) button
4. Select "Install RAIDMaster" or "Add to Home Screen"
5. The app will install and appear as a native app icon

### Method 2: APK Sideloading

1. Build the APK using the build script:
```bash
cd /home/user/webapp/raidmaster
./build-android.sh
```

2. Transfer the APK to your Android device:
   - Location: `dist/apk/RAIDMaster.apk`
   - Use USB, email, or cloud storage

3. Enable installation from unknown sources:
   - Settings → Security → Unknown Sources (Enable)
   - Or Settings → Apps → Special Access → Install Unknown Apps

4. Open the APK file on your device and install

## 🛠️ Technical Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom theme
- **State Management**: Zustand with LocalForage persistence
- **UI Components**: Custom ShadCN-inspired components
- **Build Tool**: Vite
- **Mobile Framework**: Capacitor for Android
- **PWA**: Service Worker + Web Manifest

## 🎨 Design System

### Color Palette
- **Primary Blue**: #224292
- **Background**: #F0F3FA
- **Accent Teal**: #42928b
- **Font**: Inter (sans-serif)

### Responsive Design
- Mobile-first approach
- Adaptive layouts for tablets and phones
- Touch-optimized interactions
- Offline capability through PWA

## 👥 User Personas

### Program Manager
- Quick RAID item creation
- Dashboard overview
- PDF report generation

### Workstream Lead
- Team-specific filtering
- Priority management
- Clear escalation paths

### Executive
- High-level summaries
- Critical item focus
- Governance compliance

## 🔧 Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Android SDK (for APK building)

### Local Development
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Build Android APK
./build-android.sh
```

## 📁 Project Structure
```
raidmaster/
├── src/
│   ├── components/     # React components
│   ├── pages/          # Page components
│   ├── store/          # State management
│   ├── types/          # TypeScript types
│   └── lib/            # Utilities
├── public/
│   └── manifest.json   # PWA manifest
├── android/            # Android platform files
├── dist/              # Build output
│   └── apk/           # APK files
└── capacitor.config.ts # Capacitor config
```

## 🔒 Data Storage

- **Local Storage**: All data stored locally using LocalForage
- **Offline First**: Full functionality without internet
- **Data Persistence**: Survives app restarts
- **Privacy**: No data leaves the device

## 📈 Governance Standards

| Priority | RAID Level | Decision Authority | Response Time | Escalation |
|----------|------------|-------------------|---------------|------------|
| Low | 1-4 | Team Lead | 2 weeks | Workstream Lead |
| Medium-Low | 5-9 | Workstream Lead | 1 week | Program Manager |
| Medium-High | 10-14 | Program Manager | 3 days | Program Director |
| High | 15-20 | Program Director | 24 hours | Executive Committee |
| Critical | 21-25 | Executive Committee | Immediate | C-Suite |

## 🚀 Deployment

The application is deployed as a PWA and can be:
- Accessed via web browser
- Installed as a PWA
- Distributed as an APK file

## 📝 License

Copyright © 2024 RAIDMaster. All rights reserved.

## 🤝 Support

For issues or questions, please refer to the documentation or contact the development team.

---

**Version**: 1.0.0  
**Minimum Android Version**: 13 (API Level 33)  
**Target Android Version**: 14 (API Level 34)