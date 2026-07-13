# Plush Toy Reader & Play Companion

A responsive, multi-language React Native mobile application built with Expo (v57.0.0). The app features an interactive setup flow, dynamic character personalization (ZeeZee and Guffy), a parental gate verification step, and a custom dashboard audio/story player.

---

## 🚀 Features

- **Personalized Toy Experience**: Separate, customized visual layouts, greetings, and assets depending on whether you choose **ZeeZee** (Reading Companion) or **Guffy** (Play Companion).
- **Comprehensive Localization**: Fully translated and localized into 3 languages:
  - English (EN)
  - Polish (PL)
  - Serbian (SR)
- **Math-based Parental Gate**: A secure parental control gate with dynamic math puzzles to protect child settings.
- **Interactive Audio & Story Dashboard**:
  - A mock interactive audio player (Play, Pause, Progress Bar, Scrubber).
  - Story selection list.
  - In-app locale swapper.
  - Full flow reset.
- **Fully Responsive & Adaptive Layouts**: Dynamically handles phone and tablet viewport sizes, supporting portrait and landscape orientations gracefully.

---

## 🛠️ Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v18 or higher recommended)
- **Java Development Kit (JDK 17)** (Required for building Android native files)
- **Android SDK** (Command Line Tools and platforms)
- **USB Debugging** enabled on a physical Android device, or a configured Android Emulator.

---

## 📦 Getting Started & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start the Application**:
   - Start the Expo dev server:
     ```bash
     npx expo start
     ```
   - Press **w** to run on Web.
   - Press **a** to run on an Android emulator/device.
   - Press **i** to run on an iOS simulator (macOS only).

---

## 🤖 Native Android Build Process

To generate a working Android APK (`.apk` file) locally:

1. **Prebuild Native Folders**:
   Generate the native `android` folder using Expo prebuild:
   ```bash
   npx expo prebuild --platform android --no-install
   ```

2. **Build the Debug APK**:
   Run the Gradle assemble command inside the `android` folder:
   - **Windows**:
     ```powershell
     cd android
     .\gradlew.bat assembleDebug
     ```
   - **macOS / Linux**:
     ```bash
     cd android
     chmod +x gradlew
     ./gradlew assembleDebug
     ```

3. **Output File Location**:
   Once compilation is complete, the resulting APK can be found at:
   `android/app/build/outputs/apk/debug/app-debug.apk`

---

## 📁 Repository Structure

```
├── assets/                    # Graphical assets and logos (plushies, icons, splash screen)
├── src/
│   ├── context/               # React Context providers for Application State & Localization
│   ├── locales/               # Localization JSON translation files (en.json, pl.json, sr.json)
│   ├── screens/               # Screen components (LanguageSelection, Welcome, PlushSelection, Comparison, ParentalGate, Landing)
│   └── styles/                # Global style theme definitions & responsive hooks
├── App.tsx                    # Main navigation stack entry point
├── app.json                   # Expo configurations
├── index.ts                   # Entrypoint index
├── tsconfig.json              # TypeScript compilation setup
└── README.md                  # Project instructions
```
