# Mental Wellness

An offline personal wellness app for quick daily check-ins, optional journaling, weekly summaries, and user-controlled data. Built with Expo SDK 58, React Native, TypeScript, Expo Router, and local SQLite.

## Run locally

Use Node 24 LTS (`nvm use` if nvm is installed), then install dependencies:

```sh
npm ci
```

Start in the iOS Simulator with Expo Go:

```sh
npm run ios
```

For a physical phone, run `npm start` and scan the QR code with Expo Go. For the browser, run `npm run web`.

## Features

1. Local-storage consent, with weekly summaries enabled or disabled.
2. Daily check-in: mood, and optionally stress, sleep, and one activity. Saving again on the same day updates that day's entry.
3. Journal reflections that can be added, edited, or skipped.
4. Trends for mood, stress, and sleep over fourteen days, with weekly summaries based on the most recent seven days.
5. CSV and PDF export; journal text is excluded unless selected.
6. Delete all data with a two-step confirmation.
7. Support resources for people in Canada, readable offline.

## Development

```sh
npm run check        # typecheck, lint, and tests
npx expo export --platform all
```

## Data and privacy

All data is stored on the device in `mental-wellness.db` (`check_ins`, `journals`, `settings`, `consent_events`). Queries are parameterized and multi-record operations use transactions. Summaries are computed from check-ins only and never read journal text. Android cloud backup is disabled.

Web SQLite requires WebAssembly and cross-origin isolation; static hosting must serve COOP/COEP headers and support SPA fallback.
