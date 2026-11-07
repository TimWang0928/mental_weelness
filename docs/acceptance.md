# Mental Wellness Acceptance and Evidence

Verification date: November 4, 2026, America/Toronto. Use fictional records for all course demonstrations. Record the tester, device, OS/app version, outcome, and evidence path before marking a manual check passed.

## Checks performed

| Check                                          | Result               | Evidence                                                                                      |
| ---------------------------------------------- | -------------------- | --------------------------------------------------------------------------------------------- |
| Strict TypeScript check                        | Passed on final code | `npm run typecheck`                                                                           |
| Expo lint                                      | Passed on final code | `npm run lint`                                                                                |
| SQLite and pure-logic automated tests          | 9 passed             | `tests/core.test.ts`, `npm test`                                                              |
| iOS JavaScript/Hermes bundle                   | Passed               | `npx expo export --platform all`                                                              |
| Android JavaScript/Hermes bundle               | Passed               | Same command                                                                                  |
| Web bundle including SQLite WebAssembly worker | Passed               | Same command                                                                                  |
| Browser consent decline                        | Passed               | Decline leads to Resources; return to consent available                                       |
| Browser consent accept                         | Passed               | Home opens with empty counts                                                                  |
| Browser demo seeding                           | Passed               | 14 fictional rows loaded; repeat-loading control disabled                                     |
| Browser summary evidence                       | Passed               | Seven most recent mood values displayed; initial fixture average 4.0/5 and sleep average 7.4h |
| Browser check-in update                        | Passed               | Changed mood/sleep/activity, saved, continued to Journal                                      |

Automated coverage uses actual SQLite with the same schema and repository: consent gate, durable reopen, same-day upsert, invalid inputs rejected, guarded demo seeding, complete deletion and reopen, journal edit/delete, seven-day evidence calculation, summary-off state, missing sleep and sleep zero, dates across daylight saving/year boundaries, CSV formula neutralization, journal export opt-in and HTML escaping.

An exported native bundle verifies compilation, not native installation, offline behaviour, or the system share/print UI. At inspection there were no available iOS simulator devices configured. No iOS/Android installation or end-user usability result is claimed.

## Required installed-device acceptance

| ID  | Procedure                                                   | Pass condition                                                                                            | Status                           |
| --- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------------------- |
| A01 | Fresh install, decline consent, try Home/Journal deep links | Resources accessible, entry screens require consent                                                       | Pending device                   |
| A02 | Accept with summaries off, create check-in, restart app     | Entries persist; chart works; summaries remain off                                                        | Pending device                   |
| A03 | Save mood alone, then optional values; repeat same date     | Valid fields persist; one row per date; blank optional fields stay absent                                 | Pending device                   |
| A04 | Try no mood, sleep -1/25/nonnumeric                         | Clear error; no invalid record stored                                                                     | Pending device                   |
| A05 | Journal add, skip, edit, cancel edit, delete selected       | Correct entries survive navigation/restart; others preserved                                              | Pending device                   |
| A06 | Inspect all 14 days in each chart; expand summaries         | Values and missing days match SQLite records; evidence agrees                                             | Pending device                   |
| A07 | Disable summaries, restart, re-enable                       | Choice persists; core tracking unaffected                                                                 | Pending device                   |
| A08 | Airplane mode after installed build is launched             | Check-in, journal, chart, summaries, delete function; website failures explained                          | Pending device                   |
| A09 | Export CSV and PDF with journals off and on                 | Saved files open externally, correct values, text included only by choice                                 | Pending native export            |
| A10 | Cancel deletion then confirm; close and restart             | Cancel keeps data; confirm removes entries/settings/consent and temporary exports; consent required again | SQLite tested; UI/device pending |
| A11 | VoiceOver/TalkBack, large fonts, small screen, keyboard     | Fields labelled, selected/error states usable, no clipping or blocked actions                             | Pending device                   |
| A12 | Three team members time check-in independently              | 3/3 under two minutes without intervention; record actual seconds                                         | Pending human testers            |
| A13 | Open source and follow README on second machine             | Reproducible install, compatible Expo/development build, offline demo                                     | Pending second machine           |

## Defect and review log

Fixed during implementation: Expo SDK 58 icon color typing; explicit Node types for database tests; state-reset lint issue; literal newline escapes in three headings. The newline corrections passed the final checks and were confirmed in the running browser preview.

Open release gates: native installation and sharing/printing; three timed walkthroughs; assistive-technology review; team review of safety copy and CR01 approval; reconciliation of actual hours. These gates must be closed before representing the app as the accepted semester release.

## Final run

Final code passed `npm run check` with 9/9 tests, zero TypeScript errors and zero lint errors. Expo dependency compatibility is current. `expo-doctor` passed 20/20 checks after adding the required `expo-font` peer. A fresh `expo export --platform all` completed for iOS, Android and web after the heading fixes and dependency correction.

Browser verification additionally confirmed journal persistence after reload, retained check-in changes, summary-off charts, and re-enabling summaries. CSV export was initiated successfully in the browser; native saved-file opening and PDF system-sharing checks remain pending. A final running-preview screenshot is saved as `evidence/trends-preview.png`; the browser contains only fictional demonstration entries. `evidence/verification.txt` contains the final automated check output.

No installed-device, screen-reader, or human timing results are inferred from these checks.
