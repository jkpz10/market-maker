# Sprint Tracker

Use one row per feature slice. Keep feature work on its own `feature/<kebab-case>` branch and `.worktrees/<kebab-case>` worktree. Do not start a feature until its story and acceptance criteria are Ready.

| Sprint                  | Feature                                                                                        | Branch                                       | Worktree Path                                   | Status         | Acceptance Criteria                                                                                                                                                                                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------- | ----------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sprint 0 / Foundation   | NativeWind and feature based Expo architecture                                                 | `feature/foundation-nativewind-architecture` | `.worktrees/foundation-nativewind-architecture` | Done           | NativeWind 4 stable with Tailwind 3; typed Lucide icons replace text glyphs; Discover search, categories, favorites and event cards render via extracted NativeWind feature modules; Expo Router root uses `src/app/`; TypeScript, lint, Expo dependency and Prettier checks pass. |
| Sprint 0 / Foundation   | Standard GitHub PR template                                                                    | `feature/github-pr-template`                 | `.worktrees/github-pr-template`                 | Done           | GitHub loads `.github/pull_request_template.md` for feature → develop and develop → main PRs; template provides summary, change type, Given/When/Then acceptance criteria, verification, manual Expo QA, and optional screenshots.                                                 |
| Product planning        | Merchant-first PRD and frontend screen roadmap                                                 | `feature/merchant-first-mvp-priorities`      | `.worktrees/merchant-first-mvp-priorities`      | PR Open (main) | PRD and Agile tracker define merchant Home/Search, event detail/apply, Saved, My Events, Profile, typed-fixture frontend sprints, follow-on Supabase integration, and supporting acceptance criteria.                                                                              |
| Sprint 1 (proposed)     | Merchant Home: Featured this week and three upcoming cards, with pagination                    | `feature/merchant-home-discover`             | `.worktrees/merchant-home-discover`             | In Review      | Multiple current-week featured events; first three upcoming events in date order; next page loads on scroll without duplicates; loading, empty, retry, refresh, and end states work with fixtures.                                                                                 |
| Sprint 1 (proposed)     | Separate minimal Search screen with filters, result count, six initial results, and pagination | `feature/merchant-search-results`            | `.worktrees/merchant-search-results`            | In Review      | Search has back-to-Home, keyword/date/category filters, total result count, six initial event cards, and more results on scroll; no-match and retry states are clear.                                                                                                              |
| Sprint 1 (local review) | Discover Current Events carousel with time-bound visibility and selected-location filtering    | `feature/merchant-discover-search`           | `.worktrees/merchant-discover-search`           | PR Open (develop) | Fixture-backed events where `startAt <= now < endAt` in the selected city; auto-updates at schedule boundaries and on foreground/focus; sorts by soonest end; hides when empty; reuses Featured cards and avoids duplicates.                                                       |
| Sprint 1 (local review) | Offline location selection with current-city detection and manual fallback                     | `feature/merchant-discover-search`           | `.worktrees/merchant-discover-search`           | PR Open (develop) | GeoNames Philippines catalog works offline; current location resolves to a supported city on-device; permission denial/out-of-coverage falls back to Cagayan de Oro; manual region/city selection persists and filters Discover and Search.                                        |
| Sprint 1 (local review) | Search custom date ranges with timezone-aware presets                                          | `feature/merchant-discover-search`           | `.worktrees/merchant-discover-search`           | PR Open (develop) | Today, Tomorrow, This weekend, Next 7 days, and custom inclusive ranges use selected-city timezone boundaries; overlapping events match, expired events do not, and clearing dates preserves query/category/location.                                                              |
| Foundation maintenance | Migrate project agent configuration to Codex | `feature/codex-agent-configuration` | `.worktrees/codex-agent-configuration` | PR Open (main) | Codex TOML config and PM agent parse successfully; sprint rules and Git Flow remain documented; legacy Cursor agent removed; Expo guidance retained. |
| Foundation maintenance | Adopt updated full-stack mobile engineering guide | `feature/engineering-agent-guide` | `.worktrees/engineering-agent-guide` | PR Open (develop) | All 18 supplied sections are retained; the existing two-stage Git Flow, PM agent and Expo-specific instructions remain referenced. |
| Product planning | [Organizer MVP roadmap · #11](https://github.com/jkpz10/market-maker/pull/11) | `feature/organizer-mvp-roadmap` | `.worktrees/organizer-mvp-roadmap` | PR Open (develop) | PRD, backlog, tracker and PM agent agree on Sprint 1.5 role navigation, Sprint 2 organizer priority, invitation limits, verified downpayments and manual stall assignments. |
| Foundation maintenance | Configure Codex models and reasoning defaults | `feature/codex-model-settings` | `.worktrees/codex-model-settings` | PR Open (develop) | [PR #13](https://github.com/jkpz10/market-maker/pull/13). Project TOML defines the requested model, review model, reasoning and compaction settings and preserves agent configuration. |
| Product planning | [App Store readiness roadmap · #15](https://github.com/jkpz10/market-maker/pull/15) | `feature/app-store-readiness` | `.worktrees/app-store-readiness` | PR Open (develop) | PRD, sprint tracker and backlog align on Must-priority compliance stories and release verification, with capacity reforecast before commitment. |

Sprint 1 shipped. Its rows above preserve the historical review labels. The roadmap below replaces the earlier Sprint 2–6 proposals. See the [approved scope](../PopUp-PRD.md) and [stories and checks](MVP-Agile-Tracker.md).

## Weekly forecast

Sprint 1.5 is one additional week shared by three stories, followed by the organizer dashboard in Sprint 2. Baseline forecast is 17 mock weeks and 9 live weeks, plus the additional Must-priority App Store compliance stories below. Reforecast the affected milestones before Ready and add weeks as needed. One week per goal, with 17 hours for delivery and review plus 3 hours for surprises. Reforecast after Sprints 2 and 3. Branches and paths below are planned names. Create them only when starting a Ready story. Device trials, stabilization and store review follow separately as R01–R03.

### Working screens with shared mock data

| Sprint | Feature | Branch | Worktree Path | Status | Acceptance Criteria |
|---|---|---|---|---|---|
| Sprint 1.5 | [S1.5A · guest discovery · #17](https://github.com/jkpz10/market-maker/pull/17) | `feature/guest-discovery` | `.worktrees/guest-discovery` | PR Open (main) · [#20 (draft)](https://github.com/jkpz10/market-maker/pull/20) | Browse mock active, featured and upcoming markets, open details and return to filtered results. |
| Sprint 1.5 | [S1.5B · attendee saves · #18](https://github.com/jkpz10/market-maker/pull/18) | `feature/attendee-saves` | `.worktrees/attendee-saves` | PR Open (main) · [#20 (draft)](https://github.com/jkpz10/market-maker/pull/20) | Resume Save after mock sign-in, synchronize hearts and isolate bookmarks on logout; preview privacy, support and account deletion settings. |
| Sprint 1.5 | [S1.5C · merchant workspace · #19](https://github.com/jkpz10/market-maker/pull/19) | `feature/merchant-workspace` | `.worktrees/merchant-workspace` | PR Open (develop) | Switch roles, preview an opportunity and inspect only the current business's seeded applications. |
| Sprint 2 | S02 · organizer dashboard | `feature/organizer-dashboard` | `.worktrees/organizer-dashboard` | Backlog | Switch between overlapping markets and filter tasks without mixing rosters. |
| Sprint 3 | S03 · event drafts | `feature/event-drafts` | `.worktrees/event-drafts` | Backlog | Save or copy a draft without copying participants, payments or posts. Reject invalid dates. |
| Sprint 4 | S04 · verified publishing | `feature/verified-publishing` | `.worktrees/verified-publishing` | Backlog | Only a verified organizer can publish. A failed publish preserves the draft. Preview listing filtering, reporting and moderation. |
| Sprint 5 | S05 · section layout | `feature/section-layout` | `.worktrees/section-layout` | Backlog | Upload a plan and list stalls by section. A1 can repeat across events only. |
| Sprint 6 | S06 · application forms | `feature/application-forms` | `.worktrees/application-forms` | Backlog | Preview required fields and documents. New versions preserve old submissions. |
| Sprint 7 | S07 · business equipment | `feature/business-equipment` | `.worktrees/business-equipment` | Backlog | Prefill editable business details and declared equipment without calculating loads. |
| Sprint 8 | S08 · stall preference | `feature/stall-preference` | `.worktrees/stall-preference` | Backlog | Show venue and section availability. Choosing A1 records a preference only. |
| Sprint 9 | S09 · application receipt | `feature/application-receipt` | `.worktrees/application-receipt` | Backlog | Require permits, preserve failed drafts and return one receipt per submission in My Events. |
| Sprint 10 | S10 · applicant review | `feature/applicant-review` | `.worktrees/applicant-review` | Backlog | Filter first-time applicants and issue decisions. Acceptance leaves the section pending. |
| Sprint 11 | S11 · payment invitations | `feature/payment-invitations` | `.worktrees/payment-invitations` | Backlog | Waitlist at capacity until cutoff. Only one accepted merchant receives instructions for one opening. |
| Sprint 12 | S12 · rental ledger | `feature/rental-ledger` | `.worktrees/rental-ledger` | Backlog | Verify an invited downpayment once, secure the section and reconcile the balance; disclose direct physical stall rental fees and instructions. |
| Sprint 13 | S13 · final assignment | `feature/final-assignment` | `.worktrees/final-assignment` | Backlog | Assign a unique stall inside the secured section while retaining the original preference. |
| Sprint 14 | S14 · event announcements | `feature/event-announcements` | `.worktrees/event-announcements` | Backlog | Preview participants. Retry sends one announcement to the intended event. |
| Sprint 15 | S15 · threaded replies | `feature/threaded-replies` | `.worktrees/threaded-replies` | Backlog | Keep replies and unread state within the correct post and event. Preview report and block controls. |
| Sprint 16 | S16 · brand portfolios | `feature/brand-portfolios` | `.worktrees/brand-portfolios` | Backlog | Show participating brands, menus and links without exposing private data; preview portfolio reporting. |
| Sprint 17 | S17 · saved visits | `feature/saved-visits` | `.worktrees/saved-visits` | Backlog | Persist saved visits across restart, show cancellations and open directions. |

### Supabase integration after screen review

| Sprint | Feature | Branch | Worktree Path | Status | Acceptance Criteria |
|---|---|---|---|---|---|
| Sprint 18 | S18 · live auth | `feature/live-auth` | `.worktrees/live-auth` | Backlog | Restore roles securely, clear private data on logout and reject self-verification. |
| Sprint 19 | S19 · live publishing | `feature/live-publishing` | `.worktrees/live-publishing` | Backlog | Enforce host verification on the server even when a client bypasses the UI. |
| Sprint 20 | S20 · live market details | `feature/live-market-details` | `.worktrees/live-market-details` | Backlog | Connect profiles, forms and event details. Deny another host's edits. |
| Sprint 21 | S21 · live applications | `feature/live-applications` | `.worktrees/live-applications` | Backlog | Protect permits, reject duplicate and late submissions and verify ownership. |
| Sprint 22 | S22 · live invitations | `feature/live-invitations` | `.worktrees/live-invitations` | Backlog | Race two invitations for one place. Only one succeeds and only its recipient sees instructions. |
| Sprint 23 | S23 · live payments | `feature/live-payments` | `.worktrees/live-payments` | Backlog | Verify and secure once. Reject cancelled invitations and flag late transfers; ledger records direct physical stall rent transfers accurately. |
| Sprint 24 | S24 · live assignments | `feature/live-assignments` | `.worktrees/live-assignments` | Backlog | Reject duplicate occupancy. Reconnect with accurate counts. |
| Sprint 25 | S25 · live event threads | `feature/live-event-threads` | `.worktrees/live-event-threads` | Backlog | Prevent cross-event reads and revoke access on withdrawal. |
| Sprint 26 | S26 · live public discovery | `feature/live-public-discovery` | `.worktrees/live-public-discovery` | Backlog | Connect public portfolios and saves, test privacy and regress Sprint 1 on both platforms. |

### App Store compliance (additional Must-priority stories)

Assigned to the corresponding integration milestone. All remain Backlog until sized against weekly capacity. See [acceptance criteria](MVP-Agile-Tracker.md#app-store-compliance-stories).

| Sprint | Feature | Branch | Worktree Path | Status | Acceptance Criteria |
|---|---|---|---|---|---|
| Sprint 18 | S18A · Sign in with Apple | `feature/apple-sign-in` | `.worktrees/apple-sign-in` | Backlog | Equivalent iOS sign-in alongside Google, private email, secure restoration, cancellation and guest browsing. |
| Sprint 18 | S18B · Account deletion and privacy | `feature/account-deletion-privacy` | `.worktrees/account-deletion-privacy` | Backlog | In-app deletion, confirmation, session/Apple authorization revocation, cleanup and accessible privacy and support information. |
| Sprint 19 | S19A · Content safety and moderation | `feature/listing-moderation` | `.worktrees/listing-moderation` | Backlog | Filter objectionable listings, report content, block abusive users, restrict the moderation queue, remove content and respond promptly. |
| Sprint 21 | S21A · Permit privacy and retention | `feature/permit-privacy-retention` | `.worktrees/permit-privacy-retention` | Backlog | Disclose use, restrict access, minimize collection and enforce retention/deletion for documents. |
| Sprint 25 | S25A · Thread safety | `feature/thread-safety` | `.worktrees/thread-safety` | Backlog | Filter posts and replies, report content, enforce blocks and keep moderation private and event-scoped. |
| Sprint 26 | S26A · Portfolio safety and deletion regression | `feature/portfolio-safety-deletion` | `.worktrees/portfolio-safety-deletion` | Backlog | Apply shared moderation to portfolios and verify complete account deletion across roles and integrated records. |

### Release milestones (after S26 and compliance stories)

| Sprint | Feature | Branch | Worktree Path | Status | Acceptance Criteria |
|---|---|---|---|---|---|
| Release · Pilot | R01 · Trial and stabilization | `feature/release-pilot-stabilization` | `.worktrees/release-pilot-stabilization` | Backlog | Two-market pilot, production-like TestFlight/Play testing, permission denial, supported device layouts, accessibility and all critical role journeys pass; resolve blocking defects. |
| Release · Readiness | R02 · App Store readiness | `feature/app-store-release-checks` | `.worktrees/app-store-release-checks` | Backlog | Final signed build meets current SDK and privacy manifest requirements; privacy policy, labels, support, age rating, screenshots, reviewer accounts and notes are verified. |
| Release · Submission | R03 · App Store submission and review | — | — | Backlog | Owner approves submission; track review feedback and verify remediation. Apple approval and owner publication approval are required to complete release. |

## Statuses

`Backlog` → `Ready` → `In Progress` → `In Review` → `PR Open (develop)` → `PR Open (main)` → `Done`; use `Blocked` whenever an active item cannot proceed and record the blocker in the feature notes or linked story.
