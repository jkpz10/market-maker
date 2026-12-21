# PopUp MVP Agile Tracker

**Sprint:** Sprint 1 (local review; location selection and date range added)
**Sprint Goal:** Let a merchant discover markets happening now and find opportunities in their current or chosen city and dates, using offline fixture data with clear states.
**Capacity / velocity:** Not set; estimated scope is 26 points (Home 3, Search 5, Current Events 5, Location 8, Date range 5).
**15% buffer:** Reserve 15% once team capacity is agreed; point estimates below are candidates only.
**Last updated:** 2026-12-19

## Status definitions

- **Backlog** - captured, not refined.
- **Ready** - story and acceptance criteria are clear and dependencies are understood.
- **In Progress** - actively being implemented.
- **In Review/QA** - implementation is complete and is being reviewed or verified.
- **Blocked** - cannot proceed; blocker and proposed unblocking action must be recorded.
- **Done** - all Must acceptance criteria are verified, reviewed, tests/checks pass, and the feature is deployed to its target environment.

## Sprint board

| Epic/Feature             | Story                                                                                                                           | MoSCoW | Points | Status       | Owner | Blockers                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------- | -----: | -----: | ------------ | ----- | -------------------------------------------------------------------------------------------- |
| Merchant Home and Search | As a merchant, I want to browse featured and upcoming events on Home so that I can quickly see relevant popups.                 |   Must |      3 | In Review/QA | TBD   | Local fixture implementation in combined review worktree                                     |
| Merchant Home and Search | As a merchant, I want a separate searchable and filterable event list so that I can find popups matching my dates and category. |   Must |      5 | In Review/QA | TBD   | Query handoff included in combined review worktree                                           |
| Discover Current Events  | As a merchant, I want to see pop-ups happening now in my selected location so that I can discover live local markets.           | Should |      5 | In Review/QA | TBD   | Fixture-backed; filters by the shared selected city ID                                       |
| Merchant location        | As a merchant, I want the app to find or let me choose and remember a city so that I see markets relevant to my location.       |   Must |      8 | In Review/QA | TBD   | GeoNames offline Philippines catalog; foreground location permission; manual picker fallback |
| Search date range        | As a merchant, I want to filter by a custom date range so that I can find markets that fit my schedule.                         | Should |      5 | In Review/QA | TBD   | Location timezone; current Search filters and event start/end intervals                      |

## Sprint 1 acceptance criteria

### Home / Discover — 3 points

- **Given** published fixture events start during the current week, **When** the merchant opens Home, **Then** multiple events appear in Featured this week; the section is hidden when there are no matches.
- **Given** upcoming fixture events exist, **When** the merchant opens Home, **Then** the first three appear in Coming up in chronological order, with additional events loaded on scroll without duplicates.
- **Given** the list is loading, empty, or fails to load, **When** the merchant views the relevant state, **Then** a loading indicator, helpful empty state, or retry action is shown; pull-to-refresh reloads the fixture list.
- **Given** no more upcoming events exist, **When** the merchant reaches the end, **Then** the list stops requesting additional pages.

### Search results — 5 points

- **Given** the merchant taps search from Home, **When** the Search screen opens, **Then** it shows a back action to Home, search field, date/category filters, and no unrelated content.
- **Given** a search/filter produces results, **When** results are shown, **Then** the total match count and up to six event cards appear on the first page.
- **Given** more than six matches exist, **When** the merchant reaches the end of the current page, **Then** the next page loads without duplicates; when more-page loading fails, the merchant can retry.
- **Given** no events match the search/filter, **When** results are shown, **Then** a clear no-results state lets the merchant adjust or clear filters.

### Current Events — 5 points

- **Given** a publicly visible event matches the selected location, **When** `startAt <= now < endAt`, **Then** it appears in Current Events; an event at its exact end instant is excluded.
- **Given** multiple current events exist, **When** the section renders, **Then** it appears above Featured this week, reuses its horizontal carousel/card styling, sorts by soonest end, and hides when no events match.
- **Given** an event is also eligible for Featured this week, **When** both sections render, **Then** its ID appears once, in Current Events.
- **Given** Discover stays open while an event starts or ends, **When** the nearest start/end boundary passes, **Then** the section updates without manual refresh or fixed-interval polling.
- **Given** the merchant returns to Discover or the app returns to the foreground, **When** eligibility is re-evaluated, **Then** current events reflect the latest schedule, publication status, and selected location.

**QA scenarios:** exact start is included; exact end is excluded; single-day and multi-day events are included while active; another city and draft/cancelled/completed events are excluded; cards sort by soonest end; Current Events hides when empty; active event IDs do not duplicate in Featured; a start/end boundary updates while foregrounded; app background/foreground and Discover blur/refocus re-evaluate eligibility.

### Merchant location selection — 8 points

- **Given** location permission is granted on first launch, **when** the device has a nearby city in the offline catalog, **then** Discover and Search use that city without sending or persisting raw coordinates.
- **Given** permission is denied or the device is outside catalog coverage, **when** location initialization completes, **then** Cagayan de Oro remains the fallback and the merchant can select a supported city manually.
- **Given** the merchant changes region, **when** the new region is selected, **then** any previously selected city is cleared and the city field remains unavailable until a region is selected.
- **Given** a city is selected in the picker, **when** the merchant confirms, **then** the city is persisted and filters Current Events, Featured this week, Coming up, and Search Results consistently.
- **Given** the merchant cancels the picker or reopens the app, **when** the picker closes or location state hydrates, **then** the last confirmed location remains unchanged and is restored.

**QA scenarios:** CDO coordinates resolve to Cagayan de Oro; distant coordinates return no match; deny/allow permission; stale location uses fresh GPS; manual location survives relaunch; changing a region clears city; a city with no fixture events shows empty states; location changes reset Search pagination; offline catalog remains available. The bundled dataset is attribution-marked GeoNames CC BY 4.0 and currently contains 17 GeoNames regions and 1,706 city/municipality records.

### Search date range — 5 points

- **Given** Search Results opens from a submitted query, **when** the merchant views Date, **then** no date range is applied and the submitted query and selected city are retained.
- **Given** the merchant chooses Today, Tomorrow, This weekend, or Next 7 days, **when** the range is applied, **then** boundaries use the selected city's timezone and the active preset is shown.
- **Given** the merchant chooses custom start/end dates, **when** the dates are applied, **then** events overlapping any part of the inclusive date range are included using an exclusive next-day boundary.
- **Given** an event has ended, **when** Search Results loads with any date filter, **then** the expired event is excluded; an active multi-day event can match if it overlaps the chosen range.
- **Given** the merchant clears or cancels the date picker, **when** Search refreshes, **then** Clear removes only the date filter while Cancel preserves the last applied range; query, category, and location remain unchanged.

**QA scenarios:** day boundary in Asia/Manila; Saturday/Sunday weekend for weekdays and Sunday; one-day range; multi-day overlap; exact exclusive end; expired event; DST transition in a timezone that observes DST; quick preset selection; cancel/clear preserving other criteria; empty/loading/error/pagination states.

**Dependency risks:** No backend is required for this screen-first prototype. The additional 13 points raise the Sprint 1 estimate to 26, and capacity remains unset; confirm the 15% buffer before sprint commitment. Keep location filtering and date-boundary logic typed and outside screen components so Supabase can replace the fixture source later. GeoNames is CC BY 4.0 and is provided as-is; refresh and validate its geographic coverage before a production catalog.

**Candidate task breakdown (3–7 tasks per story; refine during sprint planning):**

| Story      | Task                                                                                     | Skill    | Dependency                             |
| ---------- | ---------------------------------------------------------------------------------------- | -------- | -------------------------------------- |
| Home       | Define event card and typed fixture model                                                | frontend | None                                   |
| Home       | Build Featured this week and Coming up sections                                          | frontend | Fixture model                          |
| Home       | Add Current Events eligibility, location filtering, de-duplication, and boundary updates | frontend | Event timestamps and selected location |
| Home       | Add initial three-item feed pagination and duplicate guard                               | frontend | Fixture service                        |
| Home       | Add loading, empty, error/retry, refresh, and end states                                 | frontend | Sections/feed                          |
| Search     | Build minimal Search route with back navigation and filter controls                      | frontend | Home route                             |
| Search     | Implement keyword/date/category filtering and total count over fixtures                  | frontend | Fixture service                        |
| Search     | Render six-item pages and load more on scroll                                            | frontend | Filtered result model                  |
| Search     | Add no-results, request retry, and pagination states                                     | frontend | Search list                            |
| Search     | QA navigation, accessibility targets, and iOS/Android scrolling                          | QA       | Search flow                            |
| Location   | Generate the compact GeoNames catalog with source date and attribution                   | DevOps   | Downloaded GeoNames PH extract         |
| Location   | Add persisted selected-city state and hydration readiness                                | frontend | AsyncStorage and Zustand dependencies  |
| Location   | Resolve foreground GPS to nearest catalog city with denial/out-of-coverage fallback      | frontend | Offline GeoNames catalog               |
| Location   | Build searchable region/city picker with reset, Cancel, and Confirm behavior             | frontend | Location store and catalog             |
| Location   | Apply city ID consistently across Current, Featured, Coming up, and Search               | frontend | Event fixture location IDs             |
| Location   | Verify permission, offline, persistence, city filtering, and empty states                | QA       | Location picker and Discover/Search    |
| Date range | Add date-only range types, timezone boundaries, overlap logic, and presets               | frontend | Selected city timezone                 |
| Date range | Build custom calendar modal with quick picks, draft, Apply, Cancel, and Clear            | frontend | Calendar package and range helpers     |
| Date range | Combine date filtering with query/category/location before pagination                    | frontend | Search results service                 |
| Date range | Verify presets, DST, multi-day overlap, expired events, and clear/cancel behavior        | QA       | Date range picker and search service   |

## Candidate MVP backlog

These are candidates from the product brief, not Sprint 1 commitments. Refine acceptance criteria, estimates, dependencies, and task breakdown before moving a story to `Ready`.

| Epic/Feature                              | Story                                                                                                                         | MoSCoW | Points | Status  | Owner                                                                                      | Blockers                                                          |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -----: | -----: | ------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| Merchant event detail and apply           | As a merchant, I want to review an event and submit an application so that the organizer can consider me.                     |   Must |      8 | Backlog | Event discovery screens; fixed application fields; sign-in and merchant profile setup flow |
| Merchant Saved                            | As a merchant, I want to save and remove events so that I can return to opportunities without applying.                       | Should |      3 | Backlog | TBD                                                                                        | Event discovery; saved-event table/RLS                            |
| Merchant My Events                        | As a merchant, I want to see my applications, statuses, and next steps so that I know what to do for each popup.              |   Must |      5 | Backlog | TBD                                                                                        | Application flow; status/message privacy rules                    |
| Merchant Profile                          | As a merchant, I want to manage my business details so that I can reuse accurate information when applying.                   |   Must |      3 | Backlog | TBD                                                                                        | Profile fields; account/auth flow                                 |
| Supabase authentication and merchant data | As a merchant, I want secure sign-in and private application data so that my account and participation records are protected. |   Must |      8 | Backlog | TBD                                                                                        | Supabase project, OAuth/deep links, schema and RLS decisions      |
| Organizer publish and review              | As an organizer, I want to publish an event and decide on applicants so that merchants can join with clear status.            |   Must |      8 | Backlog | TBD                                                                                        | Event schema, organizer ownership, private application data rules |
| Stall assignment                          | As an accepted merchant, I want to see my named stall assignment so that I know where to set up.                              |   Must |      5 | Backlog | TBD                                                                                        | Organizer review and stall model                                  |
| Payment ledger                            | As a merchant, I want to see payment entries and my remaining balance so that I know what I still owe.                        |   Must |      5 | Backlog | TBD                                                                                        | Amount-due rule and ledger/adjustment model                       |
| Event updates and activity                | As a merchant, I want to see organizer updates and important history so that I can prepare and track changes.                 | Should |      5 | Backlog | TBD                                                                                        | Application access rules; update model                            |

## Merchant screen order

1. **Home:** multiple Featured this week cards, three Coming up cards, then infinite scroll.
2. **Search results:** separate minimal screen, back to Home, filters, total count, six initial results, then infinite scroll.
3. **Supporting event detail and application:** required to complete discovery-to-apply; if signed out, sign in and complete merchant profile setup, then return to the selected event.
4. **Saved:** saved events only, separate from applied events.
5. **My Events:** applications/participation with status and next step.
6. **Profile:** merchant business details and account settings.

Use realistic typed fixtures for this initial frontend work; keep the data access behind a feature service so screens can be wired to Supabase in the integration sprint. This is a deliberate prototype phase before connecting live reads/writes.

## Ready checklist

A story can move to `Ready` when:

- It has a role-based user story and MoSCoW priority.
- It has 3-5 testable Given/When/Then acceptance criteria, including errors and edge cases.
- It is no larger than 8 points; larger stories are split.
- It has 3-7 concrete tasks with skill tags and dependencies.
- Its data access and RLS/security behavior are understood where relevant.
- The team has capacity for it within the sprint goal and 15% buffer.

## Sprint notes

### Check-ins

| Date | Done | Next | Blockers and unblocking action |
| ---- | ---- | ---- | ------------------------------ |
|      |      |      |                                |

### Review and retro

- Shipped:
- Carried over:
- Root cause of misses:
- Process adjustment 1:
- Process adjustment 2:
