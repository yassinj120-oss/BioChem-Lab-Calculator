# BioChem Lab Calculator

Cross-platform starter project for a laboratory calculation app:
- Web app (Vite)
- Android APK (Capacitor)
- Windows installer (Electron + NSIS)

## Build locally

```bash
npm install
npm run build
```

## Windows

```bash
npm run windows
```

Installer output: `release/`

## Android

First-time setup:

```bash
npx cap add android
npm run android:sync
```

Open `android/` in Android Studio or build a debug APK:

```bash
cd android
./gradlew assembleDebug
```

GitHub Actions workflows are in `.github/workflows/`. Push to `main` or run manually from Actions. Download the APK or Windows EXE from the workflow's Artifacts section.

## Calculations included
- Concentration from sample and standard absorbance (linear zero-intercept assumption)
- Dilution equation C1V1 = C2V2
- Beer–Lambert concentration
- Common glucose, cholesterol, urea and creatinine unit conversions

Verify every calculation and conversion against laboratory SOPs and reagent instructions before clinical use.
