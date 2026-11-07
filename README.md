# Mental Wellness Monitoring Application

An offline personal wellness app for quick daily reflection, optional journaling, evidence-linked weekly summaries, and user-controlled data. Built with Expo SDK 58, React Native, TypeScript, Expo Router, and local SQLite. The seven screens follow the Initiation and Planning documents; the executable delivery change is recorded in [the revised plan](docs/implementation-plan.md).

## Run locally

Use Node 24 LTS (`nvm use` if nvm is installed). Dependencies are already installed in the current working copy. On a fresh checkout, run `npm ci` once.

For the Mac iPhone Simulator using Expo Go:

```sh
npm run ios
```

This command runs `expo start --ios --go`: it starts Metro and opens Expo Go in the simulator. It does not compile a custom native app. A simulator device must exist, and Expo Go must support this project's SDK 58. For a physical phone, run `npm start` and scan the QR code in a compatible Expo Go installation.

The generated `ios/` directory and CocoaPods/build caches were removed on November 6, 2026 at the user's request. Native app source configuration remains in `app.json`; application code remains in `src/`. Do not run `expo run:ios` for ordinary Expo Go previews: it regenerates the native project and triggers compilation. Any future feature requiring a custom native build needs a separate build step. Apple Intelligence remains deferred.

## Use the app

1. Accept local-storage consent, with weekly reflections enabled or disabled. Decline leads to Support without enabling entry capture.
2. Save mood, optionally stress, sleep, and one activity. Today’s next save updates the same date.
3. Add a journal reflection, edit it later, or skip it.
4. On Trends, select Mood, Stress, or Sleep. Tap a day to inspect its value; open a reflection’s supporting dates and values. Only the most recent seven days contribute to summaries; the chart shows fourteen calendar days.
5. In Settings, export CSV or PDF; journal text is excluded unless selected. Native exports use the system share sheet. Web CSV downloads locally; web PDF uses the browser’s print/save dialog.
6. Delete all data using the two-step confirmation. Restart: entries, preferences, and consent history are gone, and consent is required again.

The app starts empty, has no sample-data loader, and makes no runtime AI requests. Existing sample records retain their source labels; they are not automatically deleted or relabelled as personal records. Resource website links require internet. The bundled emergency and support guidance remains readable offline. A development server is needed for a development session; an installed release/development binary can cache the application code separately from its local data.

## Verification

```sh
npm run check
npx expo export --platform all
npx expo install --check
npx expo-doctor
```

The tests exercise an actual SQLite database using Node’s SQLite driver, with the same repository and schema used by Expo SQLite. Device storage and native sharing/printing still require acceptance testing on an installed iOS/Android build. See [acceptance and evidence](docs/acceptance.md).

## Support resources

Support serves people in Canada without requiring university affiliation. It links to Government of Canada information on mental health and stress, the federal directory of provincial/territorial and national services, and the verified national crisis-support service website. Emergency guidance identifies 911 for immediate danger or urgent medical help in Canada. Regional services may have their own eligibility, cost, and availability conditions. External links do not include check-ins or journal entries. Sources were checked November 6, 2026.

## Data and privacy

`mental-wellness.db` contains `check_ins`, `journals`, `settings`, and `consent_events`. Inputs use parameterized queries. Writes are serialized; multi-record operations use transactions. Local calendar dates avoid UTC midnight and daylight-saving shifts. Insights are recomputed from selected check-ins and never process journal text.

The app uses ordinary SQLite in app storage. Separate database encryption, app authentication, and backup exclusion on iOS are not implemented. Android cloud backup is disabled in app configuration. Deletion removes the app’s current records and compacts the database; it cannot remove exported copies, device backups, or guarantee forensic erasure of device storage.

Web SQLite requires WebAssembly and cross-origin isolation. Metro sets COOP/COEP headers; static hosting must serve the same headers and support SPA fallback. Do not serve `dist/` with a plain server that omits these headers.

## Project records

- [Scope change and revised work plan](docs/implementation-plan.md)
- [Acceptance and verification evidence](docs/acceptance.md)
- [AI use log](docs/ai-use-log.md)
- `docs/reference/`: unchanged copies of the two supplied course documents

## Technical references

- [Expo SDK 58 SQLite](https://docs.expo.dev/versions/v58.0.0/sdk/sqlite/)
- [Expo Router installation](https://docs.expo.dev/router/installation/)
- [Expo SDK 58 Print](https://docs.expo.dev/versions/v58.0.0/sdk/print/)
- [Expo SDK 58 FileSystem](https://docs.expo.dev/versions/v58.0.0/sdk/filesystem/)
- [Government of Canada mental health information](https://www.canada.ca/en/public-health/services/about-mental-health.html)
- [Government of Canada mental health service directory](https://www.canada.ca/en/public-health/services/mental-health-services/mental-health-get-help.html)

The interface uses English for consistency with the course deliverables. The working product name is Mental Wellness; no product naming decision is assumed.
