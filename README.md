# Kiddo: Plush Toy Reader & Play Companion

A responsive, multi-language React Native mobile application built with **Expo (SDK 54)** and **TypeScript**. The application features an interactive setup flow, dynamic character personalization (ZeeZee and Guffy), a parental gate verification step, and an interactive dashboard featuring an audio/story player.

---

## 📖 Table of Contents
1. [🚀 Features](#-features)
2. [🛠️ Tech Stack & Dependencies](#%EF%B8%8F-tech-stack--dependencies)
3. [📦 Prerequisites](#-prerequisites)
4. [📥 Getting Started & Cloning](#-getting-started--cloning)
5. [🖥️ Running the Application](#%EF%B8%8F-running-the-application)
6. [🤖 Native Android Build Process (Local APK)](#-native-android-build-process-local-apk)
7. [🚀 EAS Build & Deployment (Cloud)](#-eas-build--deployment-cloud)
8. [📁 Repository Structure & Architecture](#-repository-structure--architecture)
9. [🌐 Multi-Language Localization System](#-multi-language-localization-system)
   - [How to Add New Translation Keys](#how-to-add-new-translation-keys)
   - [How to Add a New Language (e.g., French)](#how-to-add-a-new-language-eg-french)
10. [🎨 Theme & Responsive Design System](#-theme--responsive-design-system)
11. [🛠️ Troubleshooting & FAQs](#%EF%B8%8F-troubleshooting--faqs)

---

## 🚀 Features

- **Personalized Toy Experience**: Separate, customized visual layouts, greetings, and colors depending on the chosen character:
  - **ZeeZee** (Reading Companion - Pink brand styling)
  - **Guffy** (Play Companion - Gold/Orange brand styling)
- **Comprehensive Localization**: Fully translated and localized out-of-the-box into 3 languages:
  - English (EN)
  - Polish (PL)
  - Serbian (SR)
- **Math-Based Parental Gate**: A secure parental control verification screen generating random mathematical addition, subtraction, or multiplication puzzles to prevent children from accessing parent settings.
- **Interactive Audio & Story Dashboard**:
  - Interactive audio player simulation (Play, Pause, Progress Seek Bar, Scrubber).
  - Story selection list mapping to the chosen character's theme.
  - In-app locale swapper.
  - Full application flow reset button.
- **Responsive Layout Engine**: Gracefully handles phone/tablet viewport sizes, adjusting paddings, margins, font sizes, and layout compositions dynamically on portrait and landscape mode.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: [Expo SDK 54](https://expo.dev/) (React Native 0.81.5)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Navigation**: [React Navigation v7](https://reactnavigation.org/) (`@react-navigation/native` & `@react-navigation/native-stack`)
- **Icons**: [Lucide React Native](https://lucide.dev/guide/packages/react-native)
- **Fonts**: `@expo-google-fonts/fredoka` (Fredoka Regular, SemiBold, Bold)
- **Graphics**: `react-native-svg` (for vector drawing layouts)

---

## 📦 Prerequisites

Before getting started, make sure you have the following installed on your developer machine:

- **Node.js**: `v18.x` or higher (LTS recommended)
- **Package Manager**: `npm` (comes with Node) or `yarn` / `pnpm`
- **Git**: For cloning the repository
- **Expo Go App**: Downloaded on your physical [iOS](https://apps.apple.com/app/expo-go/id1249902748) or [Android](https://play.google.com/store/apps/details?id=host.exp.exponent) device for instant wireless testing.
- **For Native Builds (Android/iOS Emulators & Compilation)**:
  - **Java Development Kit (JDK)**: JDK 17 (Required for Android Gradle compilation)
  - **Android Studio**: Android SDK, Command Line Tools, and platform packages installed. Ensure `ANDROID_HOME` is set in your environment variables.
  - **Xcode**: (macOS only) For iOS Simulator and native iOS compilation.

---

## 📥 Getting Started & Cloning

Follow these steps to clone the repository and set up the local workspace:

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/kakashihatakesh6/kiddo.git
   cd kiddo
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

---

## 🖥️ Running the Application

To run the application in development mode:

1. **Start the Expo Development Server**:
   ```bash
   npm start
   ```
   *Alternative commands:* `npx expo start` or `npm run start`

2. **Load the Application**:
   - **Expo Go**: Scan the QR code displayed in your terminal using the camera app (iOS) or the Expo Go scanner tab (Android). Your device and computer must be on the same local Wi-Fi network.
   - **Android Emulator**: Press **`a`** in the terminal to automatically boot and run on your configured emulator or connected USB device.
   - **iOS Simulator**: Press **`i`** in the terminal (macOS only).
   - **Web Browser**: Press **`w`** in the terminal to run the web fallback build.

3. **Key Bindings in Terminal CLI**:
   - `r` - Reload the Javascript bundle (hot reload).
   - `d` - Open the Expo developer menu.
   - `c` - Clear the Expo bundler cache and start fresh.

---

## 🤖 Native Android Build Process (Local APK)

You can generate a debug Android APK locally on your machine without relying on external cloud build services:

1. **Prebuild Native Directories**:
   Generate the native `android` folder (which contains Gradle files, configuration scripts, and Java components):
   ```bash
   npx expo prebuild --platform android --no-install
   ```

2. **Compile the Debug APK**:
   Run the Gradle compilation task within the generated directory:
   - **On Windows**:
     ```powershell
     cd android
     .\gradlew.bat assembleDebug
     ```
   - **On macOS / Linux**:
     ```bash
     cd android
     chmod +x gradlew
     ./gradlew assembleDebug
     ```

3. **Retrieve the Output APK**:
   Once the compilation finishes successfully, your `.apk` file is located at:
   ```
   android/app/build/outputs/apk/debug/app-debug.apk
   ```
   You can copy this file directly to any Android device or drag-and-drop it onto an emulator.

---

## 🚀 EAS Build & Deployment (Cloud)

This repository includes configuration profiles to use **EAS (Expo Application Services) Build** for cloud-based compilation:

1. **Install EAS CLI globally**:
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo Account**:
   ```bash
   eas login
   ```

3. **Trigger Cloud Builds**:
   - **Build for Android (APK / AAB)**:
     ```bash
     eas build --platform android --profile preview
     ```
   - **Build for iOS (Simulator / TestFlight)**:
     ```bash
     eas build --platform ios --profile preview
     ```

*The configuration for EAS profiles can be found and adjusted in [eas.json](file:///c:/Users/Nikhil/Downloads/Kiddo/kiddo/eas.json).*

---

## 📁 Repository Structure & Architecture

Below is a detailed layout of the workspace directories and files:

```
├── .expo/                     # Expo internal local state and cache files
├── android/                   # Native Android workspace (generated via expo prebuild)
├── assets/                    # Static multimedia assets
│   ├── images/                # App illustrations (ZeeZee and Guffy graphics, Flow Reference PDF)
│   ├── icon.png               # Launcher icon
│   ├── splash-icon.png        # Launch screen loading logo
│   └── favicon.png            # Web browser site tab icon
├── src/                       # Application source directory
│   ├── context/               # Global state providers using React Context API
│   │   ├── AppContext.tsx     # Character state & step configuration
│   │   └── LocalizationContext.tsx # Dynamic translation functions & locale triggers
│   ├── locales/               # Multilingual JSON dictionaries
│   │   ├── en.json            # English translations
│   │   ├── pl.json            # Polish translations
│   │   └── sr.json            # Serbian translations
│   ├── screens/               # Screen layout components representing user flows
│   │   ├── LanguageSelectionScreen.tsx # Screen 1: Pick App Language
│   │   ├── WelcomeScreen.tsx           # Screen 2: Warm introduction
│   │   ├── PlushSelectionScreen.tsx    # Screen 3: Choose ZeeZee or Guffy
│   │   ├── ComparisonScreen.tsx        # Screen 4: Checklist comparison table
│   │   ├── ParentalGateScreen.tsx      # Screen 5: Random math safety puzzle
│   │   └── LandingScreen.tsx           # Screen 6: Music & Story dashboard
│   └── styles/                # Styling variables and themes
│       └── theme.ts           # Dynamic design token values & responsive styling hook
├── App.tsx                    # Main app index loading fonts and wrapping context stacks
├── app.json                   # Expo manifest configuration (bundle identifier, splash, assets mapping)
├── index.ts                   # React Native entry point registration
├── tsconfig.json              # TypeScript compilation rule definitions
├── package.json               # Dependencies and command execution script mappings
└── README.md                  # This file
```

---

## 🌐 Multi-Language Localization System

Localization is managed centrally in [LocalizationContext.tsx](file:///c:/Users/Nikhil/Downloads/Kiddo/kiddo/src/context/LocalizationContext.tsx). The provider checks the current active `locale` state and resolves string paths (e.g. `landing.title`) to the translated equivalents in the JSON files.

### How to Add New Translation Keys
1. Open the English source file [en.json](file:///c:/Users/Nikhil/Downloads/Kiddo/kiddo/src/locales/en.json). Add your key-value pairs nested under the appropriate screen object, for example:
   ```json
   "landing": {
     "welcome_text": "Welcome to your Dashboard!",
     "play_audio": "Play Track"
   }
   ```
2. Open the translation files for other languages: [pl.json](file:///c:/Users/Nikhil/Downloads/Kiddo/kiddo/src/locales/pl.json) and [sr.json](file:///c:/Users/Nikhil/Downloads/Kiddo/kiddo/src/locales/sr.json). Add the same keys translated to Polish and Serbian respectively.
3. Access the translations inside components using the `t` function:
   ```tsx
   import { useLocalization } from '../context/LocalizationContext';

   const { t } = useLocalization();
   
   return <Text>{t('landing.welcome_text')}</Text>;
   ```
   *Note: If a key is missing in a secondary language (Polish or Serbian), the context has a built-in fallback helper that automatically looks up the English value to avoid crashing.*

### How to Add a New Language (e.g., French)
1. **Create the translation file**:
   Create a new file `src/locales/fr.json` and copy the keys from `src/locales/en.json`. Replace the English values with French translations.
2. **Update the Localization Provider**:
   Open [LocalizationContext.tsx](file:///c:/Users/Nikhil/Downloads/Kiddo/kiddo/src/context/LocalizationContext.tsx):
   - Import the new JSON file:
     ```typescript
     import frTranslations from '../locales/fr.json';
     ```
   - Extend the `Locale` union type:
     ```typescript
     export type Locale = 'en' | 'pl' | 'sr' | 'fr';
     ```
   - Register it in the `translations` registry:
     ```typescript
     const translations: Record<Locale, Translations> = {
       en: enTranslations,
       pl: plTranslations,
       sr: srTranslations,
       fr: frTranslations,
     };
     ```
3. **Expose the selection option**:
   Update [LanguageSelectionScreen.tsx](file:///c:/Users/Nikhil/Downloads/Kiddo/kiddo/src/screens/LanguageSelectionScreen.tsx) or the locale switcher in [LandingScreen.tsx](file:///c:/Users/Nikhil/Downloads/Kiddo/kiddo/src/screens/LandingScreen.tsx) to list `fr` alongside the other languages.

---

## 🎨 Theme & Responsive Design System

The application design details are configured globally in [theme.ts](file:///c:/Users/Nikhil/Downloads/Kiddo/kiddo/src/styles/theme.ts).

### The Colors Palette (`COLORS`)
- `primaryBg`: `#5D50C6` (Deep Purple primary brand coloring)
- `zeezeeBg`: `#FF6F91` (Pink character branding theme)
- `guffyBg`: `#FFB300` (Gold/Orange character branding theme)
- `darkPurpleBtn`: `#272061` (Deep capsule actions button backing)
- *Review the full map inside [theme.ts](file:///c:/Users/Nikhil/Downloads/Kiddo/kiddo/src/styles/theme.ts#L3-L27) for custom styling references.*

### Responsive Sizing with `useResponsive()`
To ensure visual consistency across both phones and tablets, and in both portrait and landscape orientation, components should invoke the custom React hook:
```tsx
import { useResponsive } from '../styles/theme';

const { padding, margin, titleSize, isLandscape, isTablet } = useResponsive();
```
This hook automatically:
- Retrieves dimensions from `useWindowDimensions()`.
- Calculates orientation (is `width` greater than `height`?).
- Checks if the device is a tablet (`minDim >= 600`).
- Adjusts spacings (`padding`, `margin`, `borderRadius`) and typography sizes (`titleSize`, `subtitleSize`, `bodySize`) using an adaptive scale factor (1.3x for tablets).

---

## 🛠️ Troubleshooting & FAQs

#### Q: The app throws a font loading/rendering error.
**A:** This app uses `useFonts` from `@expo-google-fonts/fredoka`. If the device is offline or the font load times out, a loading placeholder is shown. Ensure internet connectivity on initial boot, or run `npx expo start -c` to clear cache.

#### Q: How do I clear the bundler cache?
**A:** Start the developer terminal with:
```bash
npx expo start -c
```

#### Q: Android emulator is not launching.
**A:** Ensure your Android Studio emulator is fully set up and configured. Check that your path variables include the SDK path (e.g. `C:\Users\<username>\AppData\Local\Android\Sdk\platform-tools`). Run `adb devices` in your command terminal to confirm a device is visible.

#### Q: How do I test on a physical iOS device on Windows?
**A:** Download the **Expo Go** app from the App Store. Run `npm start` on Windows, ensuring both your PC and your iPhone are connected to the exact same Wi-Fi network. Scan the QR code with the iOS Camera App to run the app.
