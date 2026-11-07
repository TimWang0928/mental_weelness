# Mental Wellness Implementation Scope and Plan

Effective date: November 4, 2026. Change CR01 replaces the Figma-only delivery baseline with a functional offline mobile MVP following the user’s report that the TA requires a working app. Implementation is authorized by the project owner in this chat. The original four-member approval requirement remains a team governance step; unanimous approval and named T1–T4 assignments have not been recorded.

## Baseline change

| Area     | Planning v2                                 | Revised implementation                                                                   |
| -------- | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Delivery | Connected Figma screens and prepared states | Executable Expo React Native TypeScript app                                              |
| Data     | Fictional fixture embedded in screens       | Local SQLite CRUD plus optional fictional fixture                                        |
| Services | No live backend or model                    | No backend; device-local persistence and rule summaries                                  |
| Export   | PDF and CSV sample previews                 | Real CSV and PDF creation chosen by user                                                 |
| Deletion | Connected example states                    | Transactional deletion of local entries, settings, consent history; return to consent    |
| Proof    | Walkthrough and fixture checks              | Automated SQLite checks, platform bundles, device walkthrough and export evidence        |
| AI       | Reviewed example summary                    | Deterministic observations with supporting dates and values; Apple Intelligence deferred |

The privacy-conscious personal reflection workflow, seven screens, required mood, optional stress/sleep/activity, optional journal, fourteen-day chart, seven-day reflections, evidence links, summary opt-out, and support navigation carry forward. No diagnosis, clinical risk scoring, therapy, medication advice, passive monitoring, automatic outreach, EHR integration, or institutional data sharing is added.

## Requirement traceability

| Requirement | Implementation                                             | Acceptance                                                                                                        |
| ----------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| FR1         | `src/app/consent.tsx`, consent events and preferences      | Accept and decline persist; decline can read Resources; entries require consent                                   |
| FR2         | Home and `check-in.tsx`, `check_ins`                       | Required mood, validated optional fields, same-day update; timed walkthrough under two minutes                    |
| FR3         | Journal screen, `journals`                                 | Add, skip, edit, individual delete; persist across restart                                                        |
| FR4         | Trends and `insights.ts`                                   | Chart equals records; calendar gaps remain visible; evidence dates/values match; off and insufficient-data states |
| FR5         | Resources                                                  | Reachable from navigation and decline; external links identify provider; offline emergency guidance               |
| FR6         | Settings and export modules                                | User-selected CSV/PDF; journal text opt-in; exported values match stored records                                  |
| FR7         | Settings and `Repository.deleteAll`                        | Cancel preserves data; confirm deletes all four tables; restart requires consent                                  |
| NFR1        | Required mood and optional short form                      | Three team walkthroughs, each below two minutes without help                                                      |
| NFR2        | Pure rule summaries                                        | Evidence-linked aggregate unit tests; team copy review                                                            |
| NFR3        | Local-only processing and consent                          | No cloud API or journal processing; export and deletion acceptance checks                                         |
| NFR4        | Labelled fields/switches, selected states, readable colors | Screen reader, large text, contrast and small-screen device review                                                |
| NFR5        | Rules available without live model                         | Offline device run including restart; resource links fail gracefully                                              |

## Support audience and sources

The current Support page serves people in Canada; enrollment at Concordia or another university is not required. It uses Canadian public-health information, a Government of Canada directory of provincial/territorial and national mental health services, and a verified national crisis-support website. Regional eligibility, cost, and availability must be checked with the provider. This replaces the initial implementation’s university-specific links while retaining FR5’s wellbeing, professional-support, and urgent-help purposes. Original course documents remain historical baselines.

## Architecture and privacy decisions

Expo Router provides screens and navigation. The store opens a versioned SQLite schema; repository methods enforce consent, validate inputs, parameterize values, and serialize mutations. Check-ins use the local calendar date as their primary key. Journals have separate IDs. Consent decisions record purpose/version, time, and choice. Derived insights are recomputed rather than saved as a second source of truth. Rule reflections use at least three entries in the latest seven days and never infer causation from coincident signals.

SQLite replaces the initiation document’s proposed document store. A single local profile replaces the proposed account/service layer. Separate database encryption and access controls from the long-term initiation vision are deferred and explicitly disclosed in the app. Ordinary SQLite is not equivalent to encrypted storage. Course demonstrations must use fictional data. Secure deletion pragmas and compaction reduce residual database content but do not remove backups or externally saved exports.

Apple Intelligence is outside the critical path. A later evaluation must check supported Apple hardware/OS/language, native bridge and development build requirements, offline availability, consent, evidence-preserving structured output, and fallback behaviour. It must not become a prerequisite for check-in, journaling, charts, or export.

## Revised effort assumption

Bottom-up planning hypothesis for the entire revised scope, not a claim about hours already spent. Role names retain the original T1–T4 allocation until the team maps names and confirms availability.

| Work package | Output                                                           | Lead | Person hours | Dependencies  |
| ------------ | ---------------------------------------------------------------- | ---- | ------------ | ------------- |
| WP1          | Scope change, requirements, acceptance baseline                  | T1   | 12           | None          |
| WP2          | Feasibility, plan, budget, risk updates                          | T1   | 12           | WP1           |
| WP3          | Expo architecture, navigation, shared accessible components      | T2   | 20           | WP1           |
| WP4          | SQLite schema, validation, consent, fixture and repository tests | T3   | 28           | WP1           |
| WP5          | Home, check-in, journal and integration                          | T2   | 26           | WP3, WP4      |
| WP6          | Trends, evidence-linked rules and opt-out states                 | T3   | 24           | WP4, WP5      |
| WP7          | Resources, export and deletion                                   | T4   | 18           | WP3, WP4      |
| WP8          | Device testing, accessibility, defect fixes, progress review     | T4   | 28           | WP5, WP6, WP7 |
| WP9          | Installation instructions, evidence, report and presentation     | T1   | 16           | WP8           |

Total revised baseline: 184 person-hours. Against the original assumption of 200 available hours, reserve becomes 16 hours. The prior 160-hour Figma baseline and 40-hour reserve are superseded only if the team accepts CR01. Reconcile actual hours already spent before treating 200 hours as remaining capacity. No logged actual hours or role availability are inferred from generated code.

At the original academic rate of CAD 25/hour: baseline valuation CAD 4,600; reserve valuation CAD 400; total capacity valuation CAD 5,000. Labour remains unpaid. The existing CAD 70 cash allowance plus CAD 10.50 contingency yields a CAD 80.50 ceiling, subject to team approval. This plan assumes existing devices and local tooling; no API fees or paid subscription are committed. App Store distribution, developer memberships, EAS paid use, or new hardware need a separate cost decision.

## Milestones and dependencies

| Date in 2026           | Required output                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| November 4–9           | Record CR01 and TA requirement; submit updated planning package on November 9                                  |
| November 4–13          | Prove executable vertical slice with persistent check-in and chart; confirm installation path on target device |
| November 16–20         | Complete journal, trends, export, deletion and alternate states                                                |
| November 23            | Progress review with running app, measured actuals, open defects and installation evidence                     |
| November 24–December 2 | Device/offline/accessibility tests, three timed walkthroughs, fixes                                            |
| December 3             | Team acceptance and final package assembly                                                                     |
| December 4             | Correction and rehearsal reserve                                                                               |
| December 7             | Final submission and presentation                                                                              |

Critical dependency: requirements → schema/navigation → persisted core flow → trust controls → installed-device verification → final handoff. Planning submission remains a fixed milestone. These are target dates, not completed-work claims. Reconcile code progress and team actuals at each weekly review. If reserve is insufficient, defer visual polish and optional AI before cutting FR1–FR7.

## Revised risk register

P and I use the original 1–5 ordinal scale. High: score 12–25 or privacy/safety impact 5; Medium: score 6–11 except high overrides; Low: 1–5. This resolves the Planning v2 overlap at score 6.

| ID  | Risk and trigger                                                   | P   | I   | Rating           | Response and proposed owner                                                                              |
| --- | ------------------------------------------------------------------ | --- | --- | ---------------- | -------------------------------------------------------------------------------------------------------- |
| R1  | Rule wording appears diagnostic or unsupported                     | 2   | 5   | 10 High override | Limit observations to data, show evidence, T4 reviews copy; live AI deferred                             |
| R2  | Personal data entered into course demo or exposed in export/backup | 3   | 5   | 15 High          | Fictional demos, clear storage disclosure, journal opt-in, delete tests; T1/T4                           |
| R3  | Executable requirement consumes schedule reserve                   | 4   | 4   | 16 High          | CR01 triggered; revise WBS/capacity and weekly forecast; T1                                              |
| R4  | Device build, SDK or Expo Go compatibility prevents install        | 3   | 4   | 12 High          | Lock dependencies, pin supported Node, test installed build early, retain video plus source; T2          |
| R5  | Absence blocks critical handoff                                    | 3   | 4   | 12 High          | Backup role and reproducible setup; use reserve for defects; T1                                          |
| R6  | Stored values and displayed trend disagree                         | 3   | 3   | 9 Medium         | Single repository, deterministic tests, display evidence and gaps; T3                                    |
| R7  | User mistakes app for emergency monitoring                         | 2   | 5   | 10 High override | Explicit unmonitored boundary and reachable support screen; T4                                           |
| R8  | Check-in or assistive navigation is difficult                      | 3   | 3   | 9 Medium         | Optional fields, labelled controls, three timed device walkthroughs; T2/T4                               |
| R9  | Deletion or export is incomplete on a platform                     | 3   | 5   | 15 High          | Test reopen after delete, all tables, generated-file cleanup, system sharing, saved-copy boundary; T3/T4 |
| R10 | Native AI depends on unavailable device/OS or unsafe output        | 4   | 3   | 12 High          | Defer; do not put it on the critical path; T3                                                            |

## Handoff and change control

Final package must include reproducible source and lockfile, an installed-device demo or installation path accepted by the TA, clearly fictional dataset, acceptance checklist and screenshots/video, actual-hours and defects log, updated risk register, AI-use record, and final report/presentation. Figma is supplementary if retained. Team approval, device acceptance, and final course submission remain distinct from code generation and bundling.

Source baselines: unchanged Initiation and Planning v2 DOCX copies under `docs/reference/`. Course dates and original role/capacity/budget assumptions above come from Planning v2. The TA requirement is reported by the user on November 4; no independent TA message or revised rubric is claimed.
