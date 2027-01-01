# Sprint 2 — Organizer dashboard implementation plan

**Goal:** An organizer can enter their workspace, select one of their markets, understand merchant demand and outstanding work, and inspect the corresponding merchants.

**Baseline:** Sprint 1.5 release PR #20 and merchant-interest planning PRs #22–23 have merged. Build from latest `origin/develop`. Roadmap references are the [PRD](../PopUp-PRD.md), [S02 acceptance criteria](MVP-Agile-Tracker.md#s02--organizer-dashboard) and [sprint tracker](SPRINT_TRACKER.md).

## Capacity and assignments

| Slice | Owner | Points | Hours | Branch |
|---|---|---:|---:|---|
| S02A | Organizer workspace agent (`s02a_organizer_workspace`) | 2 | 5 | `feature/organizer-workspace` |
| S02B | Organizer dashboard agent (`s02b_organizer_dashboard`) | 3 | 7 | `feature/organizer-dashboard` |
| Integration, QA and review | MVP technical lead | — | 5 | Verify both slices |
| Contingency | MVP technical lead | — | 3 | — |
| **Total** | | **5** | **20** | |

Both assigned story agents reviewed the Expo `building-native-ui` skill v1.0.1 (local Expo plugin) and their relevant references during planning. Implement with the existing React Native, NativeWind, Expo Router and Lucide patterns. Use Expo Go first where compatible. Check the installed Expo SDK version and corresponding official documentation when implementing. Each agent owns a dedicated worktree and PR targeting develop.

## S02A — Organizer workspace and event switcher

As an organizer, I want to enter my workspace and select an owned market so that I can work in the correct event.

- Extend the mock session and profile workspace switcher for eligible organizer identities. Use existing JS Tabs and Stack.Protected route conventions. Dashboard, Events, Updates and Profile are available. Updates is a read-only mock preview of event-scoped unread updates. Later stories add the publishing and delivery workflow.
- Assign stable organizer and event IDs to fixtures. Provide two owned events (including overlapping dates) and an event owned by another organizer. Model repeat weekends as independent event IDs, even when their names match.
- Store the selected event within the organizer workspace. Validate ownership on entry, event switching and private navigation. When the user changes workspace, switches identity or logs out, clear private selection and prevent Back or a direct link from restoring access.
- Supply the selected organizer and event identifiers to S02B through the Dashboard route and use the same selection for the Updates preview. Use the existing `formatEventDateRange` in `src/features/events/utils/dateRange.ts`. Keep the selected event name, dates and venue visible.

**Acceptance:** Eligible organizer can enter and navigate the workspace; switching an owned market updates its ID and dates together; an unrelated account or foreign event link cannot show private information; signing out or switching workspaces prevents Back from reopening the prior private route.

**Ownership:** `src/features/session/`, `src/features/profile/screens/ProfileScreen.tsx`, `src/app/_layout.tsx` and tab layouts, organizer ownership fixture adapter and selection UI under `src/features/organizer/`. Preserve pending save/apply sign-in and mock account deletion flows. Read Expo skill route-structure and tabs references. Validate mock identity restoration and selection before introducing S02B.

## S02B — Dashboard metrics and filtered rosters

As an organizer, I want to see demand and tasks for my selected market so that I can plan the event and identify merchants who need attention.

- Build a typed event-scoped mock service, `getOrganizerDashboard(organizerId, eventId): Promise<OrganizerDashboardSnapshot>`, with capacity, interest and roster records. Scope reads and cache keys by organizer ID and event ID, validating ownership. Seed distinct data for the two owned markets, including a merchant with different statuses across weekends.
- Render interested businesses, applicants, accepted merchants and remaining slots as distinct metrics. Count unique businesses expressing interest per event. Derive remaining capacity from total places minus secured places and active invitations, without double counting. Interest and acceptance leave capacity unchanged.
- Display actionable counts for pending applications, missing permits, outstanding balances and pending stall assignment. Tapping a count opens the matching filtered names for that event. A zero result displays a scoped empty state. Include a seeded unread update count and matching event-scoped list. All task counts derive from the same snapshot; a merchant can match several tasks.
- Handle loading, error, retry and delayed fetches using the selected event identity. Clear previous-event data and reset roster filters when selecting a different event. Use request generation or equivalent keyed state to ignore superseded success and error responses. Retry the current selection only.
- Use existing theme, accessible press targets, readable metric labels, scrollable layouts, safe insets and consistent back behavior.

**Acceptance:** All counts and names update together on switching; each metric drill-down count matches its roster; empty and retry states remain scoped; a slow Saturday response cannot overwrite Sunday; two weekends keep independent demand, applications, acceptance and capacity.

**Ownership:** `src/features/organizer/` dashboard screen, metrics and roster components, isolated dashboard types/service/hooks and metric and asynchronous-state tests. Use existing React state and effects for the mock data layer; the current package has no TanStack Query dependency. Read Expo skill controls and relevant layout/navigation references. Plan against the agreed event selection interface before S02A merges.

## Integration contract and sequence

1. Agree on `organizerId`, `eventId`, event selection ownership and the Dashboard component interface. S02A owns workspace route composition. S02B owns dashboard internals and filtered roster logic.
2. Start S02A from latest develop. Verify protected route entry, workspace switching, event selection, and existing guest/attendee/merchant behavior before opening its PR.
3. S02B can design and test against an isolated typed fixture harness while S02A is under review. The implementation worktree starts from latest develop after the owner merges S02A so that the dependency is available without a local merge.
4. Integrate dashboard data into the workspace and verify the full selected-event journey. Submit S02B PR to develop and follow the repository's two-stage [Git Flow](GIT_FLOW.md). The owner reviews and merges on GitHub.

## Verification

- Run from `market-maker/`: `npx expo install --check`, `npx tsc --noEmit`, `npm run lint`, `npm test` and relevant formatting checks. Record the actual results.
- Test eligible and ineligible accounts, restore and logout, public discovery, saved events, application preview and merchant My Events.
- Test two overlapping events, two independent weekends, foreign organizer access, all filters and counts, zero rows, retry and out-of-order responses. Preserve the existing Friday Makers Night and Sunday Coffee Fair public counts and River Coffee application fixtures. Verify capacity using disjoint secured places and active invitations.
- Exercise Dashboard and Events on iOS and Android with screen-reader labels, large text, safe-area insets, scroll, and Back. Record device or simulator evidence and any unavailable checks.
- Compare the final acceptance checklist with S02; the sprint completes after review, release and required synchronization.

## Scope boundaries

Sprint 2 uses mock fixtures and mock session authorization. Sprint 3 covers event draft creation, Sprint 4 verified publishing, and Sprint 4.5 merchant interest submission, withdrawal, optional target and manual confirmation. Live identity, database, GraphQL and RLS remain in the later Supabase integration milestones. The two independent weekend events and seeded interest metrics provide a preview of the workflow observed in the organizer research.
