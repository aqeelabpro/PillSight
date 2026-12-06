# PillSight — Photo-and-Voice Medication Adherence App

**CS3014 Applied Human Computer Science (Fall 2026) — Project Phase 04**

PillSight is an offline-first, photo-and-voice medication adherence application designed for elderly and low-literacy patients. Patients identify medicines by large blister-strip photographs and visual pill-shape counts rather than English drug names, with **Urdu (Noto Nastaliq Urdu)** as the primary script alongside **Roman Urdu** and **English**, and on-demand Urdu voice read-aloud (`Suniye` / `سنیے`).

## Group Members & Contributions

| Sr. | Roll Number | Name | Section | Main Contribution |
|---|---|---|---|---|
| 1 | 24P-0514 | Aqeel Abbas | 5E | Group leader; design system, Figma hi-fi & prototype, shared UI components, core flows |
| 2 | 24P-0665 | Muhammad Usman | 5E | Screen flows (T1–T3), state management, AsyncStorage persistence, error/empty/loading states |
| 3 | 24P-0612 | Shameer Sheraz | 5E | Nastaliq Urdu localization, TTS (`expo-speech`), accessibility & critique validation, demo |

## Technology Stack

- **Framework:** React Native + Expo (SDK 58, TypeScript)
- **Typography:** `@expo-google-fonts/noto-nastaliq-urdu` (Noto Nastaliq Urdu 400–700)
- **Icons:** `@expo/vector-icons` (Ionicons) & `react-native-svg` (custom blister-strip & pill illustrations)
- **Audio & TTS:** `expo-audio` + `expo-speech` (ElevenLabs `eleven_multilingual_v2` / Deepgram Aura with 2.2s automatic offline `expo-speech` fallback)
- **Camera / Media:** `expo-image-picker` (Camera + Gallery photo upload)
- **Local Storage:** `@react-native-async-storage/async-storage` (100% offline-first)

## How to Install and Run

### Prerequisites
- Node.js 20+ and npm
- Expo Go app on an Android device (or Android Emulator)

### Steps
```bash
git clone <your-repo-url>
cd PillSight
npm install
npx expo start
```
Scan the QR code with **Expo Go** on Android, or press `a` to open in an Android emulator.

## Test Credentials & State Verification

- **PIN Lock (S-02):** Disabled by default for immediate demo access. Enable it in **Settings (S-13) → PIN**; the default test PIN is **`1234`**.
- **Testing Screen States (Ideal / Empty / Loading / Error):** Open **Settings (S-13)** and scroll to **Testing / Screen States** to switch between `IDEAL`, `EMPTY`, `LOADING`, and `ERROR` states across S-04, S-05, S-07, and S-10, or tap **Reset Sample Data** to restore initial medicines and 5-day history.
- **Languages:** Switch between **اردو (نستعلیق)**, **Roman Urdu**, and **English** in **Settings (S-13) → Text & Voice (S-14)**.

## Implemented Screens (S-00 to S-14)

- **S-00** First-Time Language Selection (`اردو` / `Roman Urdu` / `English`) & Visual Walkthrough with Skip
- **S-01** Splash / Launch
- **S-02** PIN Unlock
- **S-03** Assisted Setup (3-step photo-first onboarding)
- **S-04** Home / Today (`آج`)
- **S-05** Take Now (`ابھی لیں`) with duplicate-dose prevention & 30-min snooze
- **S-06** Dose Confirmation (`ہو گیا`)
- **S-07** My Medicines (`میری دوائیاں`) — photo-only list + Call Pharmacist fallback
- **S-08** Medicine Detail — schedule, stock, undo today's intake
- **S-09** Add / Edit Medicine — photo-first (no medicine name typing required) + delete confirmation
- **S-10** Today & Past Days (`آج اور پچھلے دن`) — visual circle/checkmark adherence history
- **S-11** Family & Help (`گھر والے / مدد`) — one-tap call & auto-alert toggle
- **S-12** Running Low — low-stock alerts
- **S-13** Settings — contacts, PIN, state mode tester
- **S-14** Text & Voice — text scale, language switcher, auto-speak toggle
