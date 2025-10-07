# Payslips App

A React Native mobile application built with Expo for managing and viewing employee payslips. The app provides a clean, modern interface for browsing payslip history, viewing detailed information, and downloading payslip documents.

## 📱 Features

- **Payslip List View**: Browse all available payslips with date ranges and file types
- **Payslip Details**: View detailed information about individual payslips
- **File Preview**: Preview payslip images and PDFs directly in the app
- **Download Functionality**: Download payslips to device storage with platform-specific handling
- **Modern UI**: Clean, intuitive interface with gradient buttons and smooth animations
- **Cross-Platform**: Works on both iOS and Android devices

## 🛠️ Tech Stack

- **Framework**: React Native with Expo SDK 54
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation (Stack Navigator)
- **UI Components**:
  - Expo Vector Icons (Feather icons)
  - Expo Linear Gradient
  - React Native WebView (for PDF preview)
- **File Handling**:
  - Expo File System
  - Expo Media Library
  - Expo Sharing
  - Expo Asset

## 📁 Project Structure

```
src/
├── assets/                 # Payslip image assets
├── hooks/                  # Custom React hooks
│   └── useDownloadPaySlip.ts
├── navigation/             # Navigation configuration
│   └── bottomNavigation/
├── redux/                  # State management
│   ├── slices/
│   │   └── payslipSlice.ts
│   └── store.tsx
├── screens/                # App screens
│   ├── payslipList/        # Payslip list screen
│   └── payslipDetails/     # Payslip details screen
├── types/                  # TypeScript type definitions
└── utils/                  # Utility functions
    ├── helper.ts
    └── mockPayslips.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development) or Android Studio (for Android development)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd payslipSheet
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**

   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on specific platforms**

   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web
   npm run web
   ```

## 📱 Running the App

### Using Expo Go (Recommended for development)

1. Install Expo Go on your mobile device from the App Store (iOS) or Google Play Store (Android)
2. Run `npm start` in your terminal
3. Scan the QR code with your device's camera (iOS) or the Expo Go app (Android)
4. The app will load on your device

### Using Simulators/Emulators

**iOS Simulator:**

```bash
npm run ios
```

**Android Emulator:**

```bash
npm run android
```

**Web Browser:**

```bash
npm run web
```

## 🔧 Configuration

### App Configuration

The app configuration is managed in `app.json`:

- **App Name**: "Payslips"
- **Version**: 1.0.0
- **Orientation**: Portrait
- **Permissions**:
  - iOS: Photo library access for saving payslips
  - Android: External storage permissions for file downloads

### Mock Data

The app currently uses mock payslip data located in `src/utils/mockPayslips.ts`. You can modify this file to add or update sample payslips for testing.

## 📋 Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run in web browser

## 🎨 UI/UX Features

- **Modern Design**: Clean, card-based layout with subtle shadows
- **Gradient Buttons**: Eye-catching gradient buttons for primary actions
- **Icon Integration**: Consistent use of Feather icons throughout the app
- **Responsive Layout**: Adapts to different screen sizes
- **Smooth Animations**: Touch feedback and smooth transitions
- **Empty States**: Helpful empty state messages when no data is available

## 📄 File Support

The app supports various file formats:

- **Images**: PNG, JPG, JPEG
- **Documents**: PDF (with WebView preview)

## 🔐 Permissions

### iOS

- Photo Library: Required for saving payslips to the device

### Android

- External Storage: Required for saving files to Downloads folder
- Media Library: Required for accessing and saving media files

## 🚀 Building for Production

To build the app for production:

1. **Configure app.json** with your app details
2. **Build for iOS**:
   ```bash
   expo build:ios
   ```
3. **Build for Android**:
   ```bash
   expo build:android
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is private and proprietary.

## 🆘 Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `expo start -c`
2. **Permission errors**: Ensure device permissions are granted for file access
3. **Build failures**: Check that all dependencies are properly installed

### Getting Help

If you encounter any issues:

1. Check the Expo documentation
2. Review the React Native documentation
3. Check the project's issue tracker

---

**Note**: In order to test download functionality, create an EAS build and then download PDF/image files.
