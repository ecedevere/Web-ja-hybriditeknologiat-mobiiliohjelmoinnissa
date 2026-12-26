# MemoForSec

A mobile flashcard app for learning cybersecurity terms. Create cards with a term and its meaning, study them one by one, and manage your deck. Built with React Native, Expo, TypeScript and Firebase Firestore.

<p align="center">
  <img src="./screenshots/Home.png" width="250">
  <img src="./screenshots/Study.png" width="250">
</p>
<p align="center">
  <img src="./screenshots/Add.png" width="250">
  <img src="./screenshots/Manage.png" width="250">
</p>

## Features

- **Study mode:** see a term, reveal its meaning, move to the next card (the deck loops).
- **Add cards:** create a card with a term and a meaning (up to 1000 characters).
- **Manage cards:** search by term or meaning, edit a card, delete a card (with a confirmation dialog).
- **Live data:** cards are read from Firestore with a real-time listener, so changes appear immediately on every screen.
- **Error handling:** failed reads, writes and deletes show an alert instead of failing silently.

## Tech stack

| Area | Technology |
|---|---|
| Framework | React Native with Expo |
| Language | TypeScript (strict mode) |
| Navigation | React Navigation (native stack) |
| Backend | Firebase Firestore (JS SDK) |
| Config | Environment variables (`EXPO_PUBLIC_*`) |

## Project structure

```
├── App.tsx              # Navigation
├── screens/             # Home, Study, Add, Manage
├── components/          # CardItem, CardModal
├── hooks/               # useCards: real-time card loading
├── services/            # Firestore operations: add, edit, delete
├── firebase/Config.ts   # Firebase initialisation
├── types/               # Card, NewCard
└── theme/colors.ts      # Colour palette
```

Screens only deal with the UI. Everything that talks to Firestore lives in `services/` and `hooks/`.

## Data model

Collection `cards`, one document per card:

```
{
  text: { term: string, meaning: string },
  createdAt: Timestamp
}
```

## Getting started

### Prerequisites

- Node.js and npm
- Expo Go on your phone, or an Android emulator / iOS simulator
- A free [Firebase](https://console.firebase.google.com) account

### 1. Install dependencies

```bash
git clone https://github.com/ecedevere/Web-ja-hybriditeknologiat-mobiiliohjelmoinnissa.git
cd MemoForSec
npm install
```

### 2. Set up Firebase

1. Create a project in the Firebase console.
2. Add a **Web app** to the project and copy its config values.
3. Create a **Firestore Database** (test mode is fine for local development).

### 3. Add your configuration

Copy the example file and fill in your own values:

```bash
cp .env_example .env
```

`.env` is listed in `.gitignore` and is never committed.

### 4. Run the app

```bash
npx expo start -c
```

Scan the QR code with Expo Go, or press `a` for the Android emulator or `i` for the iOS simulator. The `-c` flag clears the cache so the new `.env` values are picked up.

## Security notes

- Firebase client configuration values are not secrets: they end up in any built app. Access to the data is protected by **Firestore security rules**, not by hiding these values.
- This project has no authentication, so it is meant to run against a development database with test-mode rules. Do not store personal data in it.
- For real use, add Firebase Authentication and rules that limit each user to their own cards.

## About

Created as a course assignment on mobile programming with web and hybrid technologies, and used as a learning project for moving into cybersecurity.

## License

MIT, see [LICENSE](LICENSE).