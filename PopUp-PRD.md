# PopUp - Product Requirements Document

**Version:** 1.1
**Status:** MVP definition  
**Date:** December 19, 2026
**Product:** Mobile-first marketplace and coordination tool for popup market organizers and merchants  
**Initial pilot:** One organizer and one event in Cagayan de Oro, Philippines

## 1. Summary

PopUp gives popup organizers and merchants one place to publish events, apply, communicate an application decision, share event instructions and stall assignments, and keep a record of rental payments.

The MVP proves one workflow end to end. It is not a full social network, payment processor, or multi-city marketplace. The chosen backend is Supabase (Postgres, Auth, GraphQL, RLS, Storage, and focused Realtime subscriptions); a separate Node API is not required for the first release.

## 2. Problem and opportunity

Organizers currently coordinate event details, applications, decisions, stall assignments, and payment updates across social group chats, external forms, spreadsheets, and direct messages. Merchants must follow multiple organizer accounts and may not know whether they are accepted, waitlisted, or paid up.

PopUp should reduce repeated coordination and make the next step clear to each user.

## 3. Goals and non-goals

### Goals

1. Let an organizer publish an event with dates, location, categories, fee, rules, deadline, and a layout image.
2. Let a merchant discover an event, apply, and see a clear application status.
3. Let an organizer review applicants and record a decision.
4. Let an organizer assign a named stall and record rental installments.
5. Let a merchant view event instructions, stall label, and payment balance.
6. Pilot the core workflow with one real event and gather evidence for what to build next.

### Non-goals for MVP

- Processing or verifying payments, escrow, refunds to a payment method, or storing bank/card credentials.
- Interactive floor-plan editing or drag-and-drop stall assignment.
- In-app chat, social feeds, likes, comments, or direct messaging.
- Public merchant storefronts, portfolio galleries, or event photo albums.
- Multi-city launch, recommendations, promoted listings, or monetization.
- Advanced organizer CRM, analytics, exports, bulk actions, attendance tracking, or reusable templates.
- A separate organizer web dashboard unless pilot users demonstrate that mobile management is insufficient.

## 4. Users and permissions

### Merchant

Can manage their own merchant profile, browse published events, apply, see their own application status and event updates, and see stall/payment information tied to their application.

### Organizer

Can manage their own organizer profile, create and manage events they own, review applications for those events, set application status, assign stalls, post event updates, and record payment entries.

### Account model

One account may have both roles. Role selection enables relevant app areas; it does not grant access to another user's records. The API enforces ownership and permissions for every private operation.

## 5. MVP scope and requirements

### 5.1 Authentication and profiles

- Users sign in with Google.
- On first sign-in, create an application user record and ask whether they will use PopUp as a merchant, organizer, or both.
- Merchants create a profile with business name, one primary category (`food`, `drinks`, `non-food`), description, contact method, and optional social link.
- Organizers create a profile with organizer name and contact method.
- Users can edit their profiles and sign out.

**Acceptance criteria**

- A new user can sign in and complete the relevant profile.
- A user's role does not allow access to records they do not own or participate in.
- Authentication remains valid across app relaunches using the Supabase client session storage/refresh flow.

### 5.2 Event creation and publishing

Organizer event fields:

- Name, description, venue name/address, date, start/end time, application deadline.
- Accepted merchant categories, maximum capacity, rental fee, setup instructions, and rules.
- Optional cover image and one layout image.
- Lifecycle: `draft`, `published`, `closed`, `completed`, `cancelled`.

Requirements:

- Organizers can create and edit drafts, publish, close applications, and cancel an event.
- Only published, non-cancelled events appear in merchant discovery.
- The event detail screen clearly displays fee, deadline, location, rules, and current application status for the signed-in merchant.
- Organizer-only fields and applicant data never appear in public event results.

### 5.3 Event discovery

- Add a **Current Events** horizontal carousel immediately above **Featured this week** on Home. Show only publicly visible events in the merchant's selected location whose scheduled interval contains the current instant (`start_at <= now < end_at`). This includes single-day and multi-day events. Hide the section when there are no matches.
- On first launch, request foreground location permission and resolve the nearest supported Philippines city from the bundled GeoNames catalog on-device. Persist only the selected city. If access is denied or no city is nearby, use Cagayan de Oro as the fallback until the merchant chooses another city.
- Let merchants change location through a searchable Country → Region → City picker. Require a city before confirmation; changing a region clears the city. Apply the same selected city to all Discover sections and Search Results.
- The merchant Home screen has a **Featured this week** section that can show multiple events in a horizontal carousel. For MVP, feature events whose start date falls in the current week; this is an organic date-based section, not paid placement. Hide it when there are no matches.
- The **Coming up** section shows the first three upcoming, published events sorted by date. Fetch the next page as the merchant reaches the end of the list; stop when the server reports no more results.
- Search opens a separate, minimal screen with a back action to Home, a search field, and filters for a custom date range and accepted merchant category. Include Today, Tomorrow, This weekend, and Next 7 days quick choices. Apply date boundaries in the selected city's timezone, include events overlapping any part of the range, and exclude expired events. Show the total matching result count and six results on the first page; fetch more as the merchant scrolls when additional results exist.
- Home, search, saved, and related lists use the same event card: cover/bright placeholder, name, date, location, rental fee, category, and a save control. Do not show public counts of submitted/accepted merchants in MVP. These can create misleading expectations and add privacy/competition questions.
- Event details show organizer name, full date/time and venue, fee, accepted categories, rules, setup instructions, application deadline, and the current merchant's application state and primary action.
- A merchant can save or unsave an event for later. Saving is separate from applying and does not reserve a place.
- Discovery, search, saved-event, and event-detail screens must have loading, empty, error/retry, and pull-to-refresh states where applicable. Pagination must prevent duplicate cards and expose a retry if loading another page fails.

**Acceptance criteria**

- Given published or application-closed events are scheduled in the selected location, when an event's start instant is reached, then it appears in Current Events and is ordered by soonest end time.
- Given an event appears in Current Events, when its end instant is reached, then it disappears; upcoming, expired, cancelled, completed, draft, and unpublished events never appear there. Current Events takes precedence over Featured this week so one event is not shown twice.
- Given Discover remains open across a start or end boundary, when the next scheduled boundary passes, then Current Events updates without manual refresh; returning to Discover or bringing the app to the foreground also rechecks eligibility.
- Given published events exist, when a merchant opens Home, then the screen shows multiple events starting this week in Featured this week and up to three chronologically sorted events in Coming up.
- Given more upcoming events exist, when the merchant reaches the end of the current Coming up page, then the next page loads without duplicating events; when no more exist, pagination stops.
- Given a search/filter is submitted, when matching events exist, then the separate results screen shows the total result count and up to six initial cards, with more fetched on scroll.
- Given there are no matches or the network request fails, when the list is displayed, then a clear empty or retry state appears and Home remains reachable.
- Given a merchant saves an event, when they open Saved, then the event appears there and can be removed without creating an application.
- Do not show public counts of submitted/accepted merchants in MVP. These can create misleading expectations and add privacy/competition questions.

### 5.4 Applications and decisions

- A merchant can submit one application per event using their profile and a short event form.
- Application statuses: `submitted`, `accepted`, `waitlisted`, `on_hold`, `declined`, `withdrawn`.
- The organizer can view applicants for an owned event and change each status.
- The organizer can add a short private note and a merchant-visible decision message. Keep those fields distinct.
- The merchant sees their status, last updated time, and any message intended for them.
- A merchant cannot submit a duplicate active application. A merchant may withdraw before the organizer makes a final decision.
- Once accepted, the merchant sees event instructions and their assigned stall when available.

**Acceptance criteria**

- Each application belongs to exactly one event and one merchant profile.
- An organizer cannot review applications for another organizer's event.
- Status changes record the actor and timestamp.
- An internal organizer note is never returned to the merchant API response.

### 5.5 Stall assignment

- Organizer can add a simple list of stall labels (for example, `A1`, `A2`) and optional location notes.
- Organizer can upload one static layout image to the event.
- Organizer can assign one stall to an accepted application and change that assignment.
- A stall cannot be assigned to two active applications for the same event.
- The merchant sees the layout image and their stall label/location note.

Interactive map pins, image annotations, zoom/pan controls, and spatial stall placement are excluded from MVP.

### 5.6 Payment ledger

- Event has an amount due for an accepted merchant, either inherited from the event fee or explicitly set for that application.
- Organizer can add a payment entry with amount, date, method/reference, and optional note.
- Merchant and organizer see amount due, total recorded, balance remaining, and payment entries visible to that merchant.
- The app calculates `unpaid`, `partial`, or `paid` from the ledger.
- Corrections use a separate adjustment entry with a reason; do not silently edit or delete an existing payment record.
- Display a clear label such as **Payment recorded by organizer**. The app does not claim to confirm the transfer.

Store amounts as integer centavos with currency code `PHP`; do not use floating-point arithmetic.

### 5.7 Event updates

- Organizers can post a short text update to an owned event.
- Updates are visible to applicants and accepted merchants for that event.
- Updates show author and timestamp.
- No replies, reactions, chat, or rich media in MVP.
- The merchant can refresh/reopen the screen to see the latest update. Subscribe only to the signed-in user's relevant application, payment, and event-update changes using Supabase Realtime. Push notifications are post-pilot work.

## 6. Primary user flows

### Flow A: Organizer publishes an event

1. Sign in and select Organizer.
2. Create event draft.
3. Enter event details, fee, categories, deadline, rules, and instructions.
4. Add stall labels and optionally upload the layout image.
5. Preview the merchant-facing page.
6. Publish; event becomes discoverable.
7. Close applications when the deadline passes or capacity is reached.

### Flow B: Merchant applies

1. Sign in and complete a merchant profile.
2. Browse Home's weekly featured events and Coming up list, or open the separate Search screen and filter/search the results.
3. Optionally save an event for later; find it in Saved.
4. Open an event and review cost, rules, location, accepted categories, and application deadline.
5. Submit the short application and see a confirmation with its current status.
6. Open My Events to review submitted, decided, upcoming, or completed applications; open an item for status history and organizer messages.
7. If accepted, review setup instructions, stall assignment, amount due, payments recorded, remaining balance, and event updates when available.
8. Open Profile to update merchant business details and account settings.

### Flow C: Organizer reviews applications

1. Open an owned event and its applicant list.
2. Review each application and merchant's category/profile.
3. Set status to accepted, waitlisted, on hold, or declined.
4. Add a merchant-visible message if useful; optionally keep an internal note.
5. For accepted merchants, assign a stall.
6. Merchant sees the updated status and assignment on next refresh.

### Flow D: Organizer records a payment

1. Open an accepted application.
2. Enter the amount received, date, and optional method/reference.
3. Save; ledger total and remaining balance recalculate.
4. Merchant sees the new entry labeled as organizer-recorded.
5. For correction, add an adjustment with a reason; preserve the original entry.

### Flow E: Organizer posts an update

1. Open an owned event.
2. Post a short event update.
3. Applicants and accepted merchants see it on the event page/update list.

## 7. Data structure

Use PostgreSQL tables with foreign keys, constraints, indexes, and RLS. Supabase Auth owns authentication identities; the app keeps its business profile and roles in public tables linked to `auth.users.id`. Store money as integer centavos with currency `PHP`.

### `profiles`

```text
id                 uuid primary key references auth.users(id)
display_name       text
created_at         timestamptz
updated_at         timestamptz
```

### `user_roles`

```text
user_id            uuid references auth.users(id)
role               enum merchant | organizer
created_at         timestamptz
primary key (user_id, role)
```

A user can have both roles. Do not treat a client-supplied role as proof of authorization; RLS checks ownership/relationship to the requested rows.

### `merchant_profiles`

```text
id                 uuid primary key
user_id            uuid unique references auth.users(id)
business_name      text
category           enum food | drinks | non_food
description        text
contact             text                 -- private
social_url          text nullable
created_at          timestamptz
updated_at          timestamptz
```

### `saved_events`

```text
merchant_profile_id uuid references merchant_profiles(id)
event_id            uuid references events(id)
saved_at            timestamptz
primary key (merchant_profile_id, event_id)
```

RLS allows a merchant to create, list, and remove only their own saved events. The Saved screen lists saved events that remain published and upcoming. Saving does not reserve a place or create an application.

### `organizer_profiles`

```text
id                 uuid primary key
user_id            uuid unique references auth.users(id)
organizer_name     text
contact             text                 -- private
created_at          timestamptz
updated_at          timestamptz
```

### `locations`

```text
id                   text primary key       -- e.g. geonames:1721080
geonames_id          bigint unique
parent_id            text references locations(id) nullable
country_code         char(2)
admin_level          smallint               -- region or city in the Philippines-first catalog
name                 text
region_code          text nullable
province_name        text nullable
latitude             double precision
longitude            double precision
time_zone            text                   -- IANA timezone
source_updated_at    date
```

### `events`

```text
id                     uuid primary key
organizer_profile_id   uuid references organizer_profiles(id)
name                   text
description            text
venue_name             text
address                text
start_at               timestamptz
end_at                 timestamptz
time_zone              text (IANA zone, e.g. Asia/Manila)
city_location_id       text references locations(id)
application_deadline   timestamptz
capacity               integer nullable
rental_fee_minor       integer
currency               char(3) default 'PHP'
rules                  text
setup_instructions     text
cover_path             text nullable
layout_path            text nullable
status                 enum draft | published | closed | completed | cancelled
created_at              timestamptz
updated_at              timestamptz
```

Accepted categories can live in an `event_categories(event_id, category)` join table, with a unique pair constraint.

The frontend prototype ships a compact GeoNames Philippines catalog for offline selection and GPS-to-city matching. For Supabase, seed normalized `locations` records from that same generated catalog and retain its GeoNames IDs, source/update date, and attribution. Do not persist raw GPS coordinates. GeoNames data is CC BY 4.0 and provided as-is, so validate geographic coverage before relying on it for production decisions.

### `applications`

```text
id                     uuid primary key
event_id               uuid references events(id)
merchant_profile_id    uuid references merchant_profiles(id)
status                 enum submitted | accepted | waitlisted | on_hold | declined | withdrawn
organizer_private_note text nullable
merchant_message       text nullable
submitted_at           timestamptz
updated_at             timestamptz
updated_by             uuid references auth.users(id)
unique (event_id, merchant_profile_id)
```

Keep organizer-only notes in a separately protected field or table if GraphQL column-level exposure cannot be safely restricted for merchant requests. Prefer a private `application_notes` table with RLS limited to the owning organizer.

### `stalls`

```text
id                 uuid primary key
event_id           uuid references events(id)
label              text
location_note      text nullable
status             enum available | assigned | blocked
created_at         timestamptz
unique (event_id, label)
```

Use `stall_assignments(id, stall_id, application_id, assigned_at, assigned_by, released_at)` as a history table. Add a partial unique constraint so a stall has at most one active assignment and an application has at most one active stall per event.

### `payment_entries`

```text
id                 uuid primary key
application_id     uuid references applications(id)
entry_type         enum payment | adjustment
amount_minor       integer check (amount_minor > 0)
currency           char(3) default 'PHP'
method             enum cash | bank_transfer | e_wallet | other nullable
reference          text nullable           -- no sensitive bank credentials
note               text nullable
recorded_by        uuid references auth.users(id)
recorded_at        timestamptz
adjustment_reason  text nullable
```

Represent refunds/corrections as explicit adjustment entries with a reason and an `adjustment_direction` (`add_to_paid` or `subtract_from_paid`); preserve original entries. Derive amount due from the event or an `application_amounts` row if per-merchant pricing is needed. Calculate balance using a database view or a server-side query, not a client-supplied total.

### `event_updates`

```text
id                 uuid primary key
event_id           uuid references events(id)
author_user_id     uuid references auth.users(id)
message            text
created_at         timestamptz
```

### Storage

Use a Supabase Storage bucket for event cover/layout images. Store bucket paths in the related event rows. Apply storage policies so public event media is readable as intended and writes are limited to the event owner. Skip merchant photo portfolios in MVP.

### Important indexes

- `events(status, start_at)` for upcoming discovery.
- `saved_events(merchant_profile_id, saved_at desc)` for the merchant's Saved screen.
- `applications(event_id, status, submitted_at)` for organizer review.
- Unique `applications(event_id, merchant_profile_id)` to prevent duplicate applications.
- `payment_entries(application_id, recorded_at)` for merchant/organizer ledger views.
- `event_updates(event_id, created_at desc)` for event updates.
- Unique `stalls(event_id, label)` and partial unique indexes for active stall assignments.

## 8. Technical dependencies

### Recommended stack

- **Mobile app:** React Native + Expo + TypeScript.
- **Backend platform:** Supabase-managed PostgreSQL, Supabase Auth, GraphQL via `pg_graphql`, Row-Level Security, Storage, and Realtime.
- **Client:** `@supabase/supabase-js` for auth, session refresh, storage, and realtime; use a small typed GraphQL request helper for database queries/mutations. Generate operation types so schema changes surface during development.
- **Custom server code:** No separate Node.js API is needed for the MVP. Use PostgreSQL constraints/views for simple business rules. Add a Supabase Edge Function or database function only when a workflow needs trusted multi-step logic, integrations, or server-only secrets.
- **Google sign-in:** Configure Google as a Supabase Auth provider and set up Expo OAuth redirect/deep links for iOS and Android. Supabase's Expo guidance covers the mobile OAuth flow; test with development builds and real devices before release.
- **Realtime:** Subscribe to only the current user's relevant application, payment, and event-update rows. Enable the required tables in the Realtime publication and ensure RLS is correct. Do not subscribe to all event/application rows globally.
- **Images:** Supabase Storage for event cover and layout images; store paths in PostgreSQL and enforce bucket policies.
- **Secrets:** Use a Supabase publishable key in the app. Never ship a Supabase secret key in the app; secret keys bypass RLS. Keep OAuth client secrets and any server-only credentials in Supabase configuration/Edge Function secrets.

Supabase GraphQL is generated from the Postgres schema and supports CRUD, relationships, and Postgres security (including RLS and grants). GraphQL queries do not replace RLS: every exposed table must have deliberate grants and policies. Realtime is a separate subscription API, not a GraphQL subscription API. For this small MVP, Postgres Changes is the simplest starting point; Supabase documents Broadcast as the more scalable option for larger workloads. See [Supabase GraphQL](https://supabase.com/docs/guides/graphql), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), and [Realtime database changes](https://supabase.com/docs/guides/realtime/subscribing-to-database-changes).

### Required setup and engineering work

- Supabase project and local development workflow/migrations.
- PostgreSQL schema, foreign keys, enums/check constraints, indexes, and seeded demo data.
- Google OAuth app credentials, Supabase redirect configuration, Expo app identifiers, and deep-link configuration.
- RLS enabled on every exposed table and storage bucket; test policies with separate merchant and organizer users.
- Grants limited to the intended database roles and operations. Do not expose private application notes or contact/payment data through broad GraphQL selections.
- Unique constraints for duplicate applications and active stall assignments.
- Payment balance derived from trusted database data; do not accept a client-computed balance.
- Storage upload type/size limits and owner policies.
- Realtime publication enabled only for necessary tables; subscriptions filtered and authorized.
- Separate development and production Supabase projects; keep development credentials and demo data separate.
- Error, loading, empty, and offline states; do not show a successful payment save until Supabase confirms the write.
- Logging must not include auth tokens, private notes, or sensitive payment references.

### Suggested data operations

Use GraphQL for event discovery/detail, merchant application lists, organizer applicant views (excluding private fields from merchant operations), and event updates. Use mutations for straightforward inserts/updates protected by RLS and database constraints. Use a database function or Edge Function only for atomic multi-record operations such as assigning a stall and changing related state together, or for future third-party payment integrations.

Supabase REST/PostgREST remains available for cases where the GraphQL API or client library is a better fit. Do not create a separate Node REST API just to proxy ordinary database CRUD; keep trusted logic at the database or Edge Function layer.

## 9. UX requirements

- One mobile app with role-specific navigation; allow role switching if a user has both roles.
- Merchant tab navigation: **Home**, **Saved**, **My Events**, and **Profile**. Search is a separate screen opened from Home, with a back action returning to Home.
- Home keeps multiple weekly featured events visually distinct from the chronologically ordered Coming up feed. Show three Coming up cards initially and paginate as more are available.
- Search results reuse the Coming up event card, show a total count, and load six results initially before paginating.
- Saved contains bookmarked events that have not necessarily been applied to. My Events contains applications and participation records; keep these concepts distinct.
- My Events should make application state and next action easy to scan, with simple filters for **Needs attention / Upcoming / Past** only if these filters remain clear and useful; otherwise use a single chronological list with status labels.
- Profile lets merchants view/edit business name, category, description, contact, and social link; include sign-out and role switching when the account has both roles.
- Event details, application submission/confirmation, and application status detail are required supporting screens for a usable merchant flow, even though they were not in the initial screen list.
- Organizer navigation: Events, Applications/tasks, Profile.
- Use concise status labels with a plain-language explanation of what happens next.
- Surface deadline, rental fee, location, and rules before the merchant applies.
- Keep application submission short; reuse profile data rather than asking for it each time.
- Show timestamps on application decisions, updates, and payments.
- Use readable contrast, accessible touch targets, and Philippine peso formatting.
- Avoid building a custom design system before core flows are validated.

## 10. Success metrics for pilot

The pilot succeeds if users can replace part of their current process and want to use PopUp again.

- At least one organizer publishes and manages a real event in PopUp.
- At least 70% of pilot applications are submitted and reviewed in PopUp (target to refine after pilot size known).
- Merchants can find their application status and instructions without asking the organizer directly.
- Organizer reports less time spent reconciling signup and payment status than the previous event.
- At least one organizer agrees to use PopUp for a second event.
- Track where users abandon or return to chat/forms/spreadsheets; use those observations to prioritize changes.

## 11. Risks and mitigations

| Risk                                                              | MVP response                                                                                      |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Organizers keep treating chat/spreadsheets as the source of truth | Pilot with one event and agree which updates/statuses must be maintained in PopUp                 |
| Merchants do not want another account                             | Make discovery public where possible; require sign-in only to apply or view private status        |
| Payment records are mistaken for confirmed payments               | Label entries as organizer-recorded; do not process money or claim independent verification       |
| Organizer notes or payment details leak                           | Enforce RLS policies and test access using separate merchant/organizer accounts                   |
| Stall plans are hard to understand on a small phone               | Start with static layout plus an explicit stall label and location note                           |
| Google sign-in setup delays mobile work                           | Configure bundle/package IDs and development builds early; keep auth behind a small app interface |

## 12. Explicit cuts to keep the product simple

Cut or defer these from the first release:

1. **Full merchant marketplace features** (saved searches, ranking, recommendations, promoted events). Start with a chronological list and simple category/date filters.
2. **Live counts of applicants and accepted vendors.** They may expose sensitive organizer decisions and require careful interpretation.
3. **Push notifications.** Use focused Supabase Realtime subscriptions for important status/payment changes; defer push notifications until users say they miss updates.
4. **Interactive floor plans.** Use one uploaded image plus named stall and location note.
5. **Payment processing.** Record payments manually as a ledger; financial integrations add fees, failures, refunds, disputes, and compliance work.
6. **Merchant photo portfolio, organizer galleries, and social features.** They are valuable for marketing but do not prove the signup/coordination workflow.
7. **Cross-event CRM, attendance tracking, and merchant scoring.** Keep only a basic “new or returning” indicator if prior participation data exists in PopUp.
8. **Custom questions and event templates.** Start with a fixed application form; add customization only after a real organizer needs it.
9. **Separate web dashboard.** Build one only if event setup/review proves too cumbersome on mobile.
10. **Multiple backend options.** Commit to Supabase for this version; do not add a separate Node/MongoDB backend or duplicate data layer.
11. **Multiple authentication methods.** Start with Google sign-in; add email/password if pilot feedback shows Google-only blocks merchants.
12. **Automated business model.** Do not charge or sell promotion until repeat usage and willingness to pay are established.

### Recommended smallest usable pilot

If implementation time becomes tight, ship only:

- Google sign-in and basic merchant/organizer profiles.
- Organizer creates/publishes event.
- Merchant browses and submits one fixed-form application.
- Organizer accepts/waitlists/declines; merchant sees status and message.
- Organizer records amount due and payment entries.

Add static layout and stall labels after the application flow works. Add event updates after the organizer can reliably communicate decisions in the product.

## 13. Open product decisions

Resolve these with the pilot organizer before implementation details are locked:

1. Are event details public before application, or invitation-only?
2. What is the minimum information required from every merchant to apply?
3. Can a merchant edit or withdraw an application, and until what point?
4. Can accepted merchants be moved to waitlist, and what notification/message is required?
5. Is the fee always fixed for an event, or can it differ per merchant/stall?
6. Who can see event updates: all applicants or accepted merchants only?
7. Does the organizer need a web interface for setup, review, or stall assignment?
8. Which real event and organizer will be the pilot?

## References

- [Expo Google authentication](https://docs.expo.dev/guides/google-authentication/)
- [Supabase React Native Auth quickstart](https://supabase.com/docs/guides/auth/quickstarts/react-native)
- [Supabase GraphQL](https://supabase.com/docs/guides/graphql)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)
- [Supabase Realtime database changes](https://supabase.com/docs/guides/realtime/subscribing-to-database-changes)
