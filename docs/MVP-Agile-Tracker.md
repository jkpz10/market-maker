# PopUp MVP Agile Tracker

**Sprint:** Sprint 1 proposed; not committed
**Sprint Goal:** Let a merchant discover local popup events through Home or Search using realistic fixture data, including filtering, pagination, and clear list states.
**Capacity / velocity:** Not set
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

| Epic/Feature | Story | MoSCoW | Points | Status | Owner | Blockers |
|---|---|---:|---:|---|---|---|
| Merchant Home and Search | As a merchant, I want to browse featured and upcoming events on Home so that I can quickly see relevant popups. | Must | 3 | Backlog | TBD | Agree event card content and fixture dataset |
| Merchant Home and Search | As a merchant, I want a separate searchable and filterable event list so that I can find popups matching my dates and category. | Must | 5 | Backlog | TBD | Home event card; confirm date filter behavior |

## Proposed Sprint 1 acceptance criteria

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

**Dependency risks:** No backend is required for this screen-first prototype. Keep event data typed and accessed through a fixture service so the later Supabase integration can replace the source without moving business logic into screen components. Confirm timezone/date boundary for “this week” before connecting live data.

**Candidate task breakdown (3–7 tasks per story; refine during sprint planning):**

| Story | Task | Skill | Dependency |
|---|---|---|---|
| Home | Define event card and typed fixture model | frontend | None |
| Home | Build Featured this week and Coming up sections | frontend | Fixture model |
| Home | Add initial three-item feed pagination and duplicate guard | frontend | Fixture service |
| Home | Add loading, empty, error/retry, refresh, and end states | frontend | Sections/feed |
| Search | Build minimal Search route with back navigation and filter controls | frontend | Home route |
| Search | Implement keyword/date/category filtering and total count over fixtures | frontend | Fixture service |
| Search | Render six-item pages and load more on scroll | frontend | Filtered result model |
| Search | Add no-results, request retry, and pagination states | frontend | Search list |
| Search | QA navigation, accessibility targets, and iOS/Android scrolling | QA | Search flow |

## Candidate MVP backlog

These are candidates from the product brief, not Sprint 1 commitments. Refine acceptance criteria, estimates, dependencies, and task breakdown before moving a story to `Ready`.

| Epic/Feature | Story | MoSCoW | Points | Status | Owner | Blockers |
|---|---|---:|---:|---|---|---|
| Merchant event detail and apply | As a merchant, I want to review an event and submit an application so that the organizer can consider me. | Must | 8 | Backlog | Event discovery screens; fixed application fields; sign-in and merchant profile setup flow |
| Merchant Saved | As a merchant, I want to save and remove events so that I can return to opportunities without applying. | Should | 3 | Backlog | TBD | Event discovery; saved-event table/RLS |
| Merchant My Events | As a merchant, I want to see my applications, statuses, and next steps so that I know what to do for each popup. | Must | 5 | Backlog | TBD | Application flow; status/message privacy rules |
| Merchant Profile | As a merchant, I want to manage my business details so that I can reuse accurate information when applying. | Must | 3 | Backlog | TBD | Profile fields; account/auth flow |
| Supabase authentication and merchant data | As a merchant, I want secure sign-in and private application data so that my account and participation records are protected. | Must | 8 | Backlog | TBD | Supabase project, OAuth/deep links, schema and RLS decisions |
| Organizer publish and review | As an organizer, I want to publish an event and decide on applicants so that merchants can join with clear status. | Must | 8 | Backlog | TBD | Event schema, organizer ownership, private application data rules |
| Stall assignment | As an accepted merchant, I want to see my named stall assignment so that I know where to set up. | Must | 5 | Backlog | TBD | Organizer review and stall model |
| Payment ledger | As a merchant, I want to see payment entries and my remaining balance so that I know what I still owe. | Must | 5 | Backlog | TBD | Amount-due rule and ledger/adjustment model |
| Event updates and activity | As a merchant, I want to see organizer updates and important history so that I can prepare and track changes. | Should | 5 | Backlog | TBD | Application access rules; update model |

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
|---|---|---|---|
|  |  |  |  |

### Review and retro

- Shipped:
- Carried over:
- Root cause of misses:
- Process adjustment 1:
- Process adjustment 2:
