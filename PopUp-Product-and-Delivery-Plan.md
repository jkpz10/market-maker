# PopUp: Product and Delivery Plan

**Working title:** PopUp  
**Product:** A local popup market platform connecting event organizers and small merchants  
**Initial market:** Cagayan de Oro, Philippines (a starting assumption based on the founder's CV)  
**Document status:** Product discovery and MVP plan  
**Last updated:** December 19, 2026

## 1. Product idea

PopUp replaces scattered Instagram group-chat updates and separate signup forms with one shared place to discover popup markets, apply, receive a decision, review event instructions and stall assignments, and track rental payments.

### Problem to solve first

Organizers repeat the same coordination work across chats, forms, spreadsheets, and payment messages. Merchants have to follow multiple accounts and may be uncertain whether their application was received, accepted, waitlisted, or paid in full.

### Product promise

- **For organizers:** Publish an event once, review applications in one queue, assign stalls, and keep merchants updated.
- **For merchants:** Find events, apply with a reusable profile, see a clear application status, and keep event details and payment records together.

### Initial validation goal

Before building the full marketplace, interview 5-8 local organizers and 10-15 merchants. Confirm how often events happen, how signup and selection work, what merchants need to submit, how deposits and balances are recorded, and whether organizers will use a dedicated tool. Ask for permission to pilot with one real event.

## 2. Product principles

1. Make event status and next steps obvious.
2. Keep organizer workflows fast on a phone; offer a simple web console for event setup and bulk review if pilots request it.
3. Collect only information needed to apply and run an event.
4. Show payment records as organizer-entered records in the MVP; do not imply the app processed or verified a bank transfer.
5. Build trust through visible timestamps, clear status changes, and event history.
6. Keep the first release focused on one city and a small number of pilot organizers.

## 3. Users and roles

### Merchant

Creates a business profile, discovers public events, applies, checks application status and instructions, views assigned stall and payment balance, and keeps participation history.

### Organizer

Creates and publishes events, reviews and categorizes applications, accepts/holds/waitlists/declines applicants, assigns stalls, posts updates and maps, records payment installments, and reviews merchant participation history.

### Platform administrator (later)

Handles reports, account support, organizer verification, and platform-wide configuration. Admin functions are out of the MVP unless needed for the pilot.

A person may participate as both a merchant and organizer. Use role-based permissions rather than assuming one account always has one role.

## 4. MVP scope

The MVP should support one complete workflow: an organizer publishes an event; a merchant discovers and applies; the organizer makes a decision, assigns a stall, and records payment; the merchant sees the updated information.

### P0 - required for pilot

**Accounts and profiles**

- Sign up and sign in with Google.
- Choose or add Merchant and Organizer roles.
- Merchant profile: business name, description, category (food, drinks, non-food), contact details, and optional social link.
- Organizer profile: organizer name and contact details.
- Edit profile and sign out.

**Event discovery and details**

- Current Events carousel above Featured this week: show published, non-completed events in the selected city while `start_at <= now < end_at`; sort by soonest ending, hide when empty, and don't duplicate a current event in Featured this week.
- Merchant Home: multiple events starting this week in Featured this week, followed by the first three upcoming published events in Coming up; paginate Coming up as the merchant scrolls.
- Separate minimal Search screen with back-to-Home action, search, date/category filters, total result count, six initial results, and infinite pagination.
- Save/unsave events for later; Saved is separate from My Events and does not reserve a place.
- Reuse one event card across Home, Search, and Saved. Event detail: title, dates and hours, venue/address, organizer, application deadline, accepted categories, capacity when supplied, rental price, rules, setup instructions, and current application state. Do not show counts of applicants or acceptances.
- Clear event lifecycle: draft, published, closed, completed, cancelled.

**Merchant navigation and follow-through screens**

- Bottom tabs: Home, Saved, My Events, Profile. Search opens as a separate screen from Home.
- Event detail and application screens let a merchant review terms, submit a short application, and see confirmation.
- My Events lists the merchant's applications/participation with readable status, next step, organizer message, and access to instructions, stall assignment, updates, and payment ledger when available.
- Profile lets a merchant view/edit business details and account settings, sign out, and switch roles when enabled.
- Lists include loading, empty, error/retry, refresh, and pagination states as applicable.

**Applications**

- Merchant applies to an event using their saved profile and a short fixed form.
- Merchant can see own application status: submitted, accepted, waitlisted, on hold, declined, or withdrawn.
- Organizer sees a private applicant list with category, application time, returning/new marker, participation history, and notes.
- Organizer can change status and optionally include a message to the merchant.
- Prevent duplicate active applications to the same event.

**Stall plan**

- Organizer uploads one event layout image (PNG/JPG/PDF previewed as an image in MVP).
- Organizer creates stall records with label, location notes, and status (available, assigned, blocked).
- Organizer assigns an accepted merchant to a stall.
- Merchant sees their stall label and layout image with a visible marker or accompanying label. Interactive blueprint editing is later scope.

**Rental payment tracking**

- Organizer records amount due, installment amount, date, payment method/reference, and optional note.
- Show total due, amount recorded, and remaining balance to merchant and organizer.
- Payment status is derived: unpaid, partial, paid, or refunded/adjusted (adjustments require an audit reason).
- MVP is a ledger/record of payments; no card processing, escrow, or automatic bank verification.

**Event updates and activity history**

- Organizer posts event updates; merchants with an application can view them.
- Keep an activity timeline for application status, stall assignment, event updates, and payment record changes.
- Realtime UI updates for relevant application, update, and payment changes while the app is open.
- Push notifications are a follow-on unless needed by pilot; in-app status and update history are P0.

### P1 - after pilot feedback

- Push notifications and reminders.
- Multiple event layout pages, zoom/pan, interactive stall placement, and conflict prevention.
- Organizer merchant CRM: search, tags, new/returning labels, participation and attendance history across events.
- Application review filters, bulk status actions, exports, waitlist promotion, and reusable event templates.
- Event photo galleries and merchant setup galleries with moderation/reporting.
- Calendar export and merchant portfolio sharing link.
- Email notifications and transactional templates.

### P2 - growth and revenue experiments

- Organizer paid plans, per-event fees, promoted listings, or optional merchant discovery boosts.
- Verified organizer profiles and trust indicators.
- In-app payments only after validating demand, payment provider availability, fees, refunds, disputes, and local requirements.
- Multi-city discovery, analytics, recommendation, and sponsor tools.

Do not choose a revenue model until organizer and merchant interviews identify who receives enough value to pay and what existing costs the product replaces.

### Discovery proposal · Check merchant interest before confirming dates

This proposal is unscheduled. The current pilot requirements and sprint commitments stay unchanged.

**What organizers do today**

- **Dear Market** advertised December 18–20 and December 25–27 through one Google Form. Merchants chose a weekend, checked a separate booth layout and messaged the organizer about availability. The ₱3,000 three-day fee, category limits, power requirements, photos and agreements illustrate the details merchants review before applying. [Separate weekend listings](PopUp-PRD.md#one-event-per-weekend) keep those details and applications tied to the right dates.
- **The Village Mercato** polled its channel about December 18–20 in Uptown. The organizer set a target of 20 merchants before announcing the pop-up. One snapshot showed 53 positive votes. Later posts counted down from five slots to four, three and full, with individual confirmations still pending. The screenshots do not show how many voters secured booths.

**Proposed workflow**

1. A verified organizer shares a tentative date range and general area under **Gathering interest**. Merchants can find it by date and location. Private drafts stay hidden and attendee listings show only confirmed events.
2. A merchant taps **Interested** without completing a booth application. Count each business once per event and let it withdraw. Saves and reactions do not count.
3. The organizer sees the current count against an optional target, for example **17 of 20 businesses interested**. The organizer decides whether to confirm the dates, wait or close the proposal. Reaching the target triggers no automatic action. If dates change, ask businesses to reconfirm before counting them for the new dates.
4. The organizer finalizes the details and opens applications on the same event. Interested merchants review the terms and explicitly choose **Apply**. Interest creates no application, waitlist entry, booth hold or payment obligation. Existing review and payment rules still apply.

## 5. Suggested user journeys

### Merchant applies

1. Open Home and browse Featured this week and the first three Coming up events, or open Search to filter/search the six-result first page and paginate.
2. Optionally save an event for later; find or remove it in Saved.
3. Review the event details, rules, cost, accepted categories, and application deadline.
4. Create or confirm the merchant profile, submit the short application, and see a timestamped confirmation.
5. Open My Events to see application status, organizer message, and next step; return to the application detail for the latest history.
6. If accepted, review stall assignment, instructions, amount due, recorded installments, and remaining balance.
7. Use Profile to maintain business details and account settings; after the event, My Events retains the participation record.

### Organizer manages an event

1. Create an event as a draft and add event details, rules, dates, price, and application questions.
2. Upload the layout and define stalls.
3. Publish the event.
4. Review applications, merchant category, new/returning status, and history.
5. Accept, hold, waitlist, or decline with an optional message.
6. Assign stalls and post updates.
7. Record payments and see balances.
8. Mark event complete and retain participation history.

## 6. Agile delivery roadmap

Use one-week or two-week iterations. At the start of each iteration, choose a small outcome; at the end, demo it to at least one organizer or merchant. Maintain a prioritized backlog and revise it after each pilot conversation.

### Sprint 0 - foundation (complete)

- Expo React Native app with TypeScript, Expo Router, NativeWind, icon library, formatting, and PR workflow.

**Exit:** The app foundation is ready for merchant screen work.

### Sprint 1 - merchant Home and Search screens

- Build the merchant tab shell and Home screen using typed fixture data.
- Add the Current Events carousel above Featured this week using published/application-closed fixtures in the selected pilot city; update visibility on schedule boundaries, screen focus, and app foreground.
- Show multiple current-week events in Featured this week and three initial Coming up event cards.
- Add the separate minimal Search screen with filters, result count, six initial results, and cursor-style infinite scrolling over fixtures.
- Match event cards across Home and Search; add loading, empty, error/retry, refresh, and end-of-results states.
- Add a foreground current-location lookup using the offline GeoNames Philippines catalog, a searchable region/city picker, and a persisted selected city shared by Discover and Search.
- Add custom Search date ranges with timezone-aware Today, Tomorrow, This weekend, Next 7 days, and calendar selection.

**Exit:** A merchant can see markets happening now in their selected city, browse/search/filter/paginate the local event catalogue, and get clear list states; no production event API is required for this screen-first prototype.

### Sprint 1 addition — location selection and date-range filtering

Use the downloadable GeoNames Philippines country extract as an offline city catalog. Keep its attribution and download date with the generated JSON and provide a regeneration script so the same normalized records can seed Supabase later. GeoNames data is licensed CC BY 4.0 and is supplied as-is; treat it as prototype geography, not a guaranteed current government boundary register. On first launch, request foreground location permission and map coordinates to the nearest supported city on-device. Persist only the selected city; keep Cagayan de Oro as the fallback if permission is denied or no supported city is close.

Represent each city with its GeoNames ID, name, region and province, coordinates, and IANA timezone. Store the confirmed city in a persisted Zustand store backed by AsyncStorage. Filter Current Events, Featured this week, Coming up, and Search Results by the same city ID. Do not call an external location API at runtime or persist raw GPS coordinates.

Search stores its optional date filter as inclusive date-only start/end values. Convert them to local-midnight instants in the selected city's timezone, query using `[startInclusive, endExclusive)`, and match events that overlap the interval. Keep the submitted query and category when the date range is cleared. Exclude expired events; active events can match if their scheduled interval overlaps the range. “This weekend” means Saturday and Sunday in the selected city’s timezone.

The Sprint 1 addition is estimated at 13 points (location selection 8; date range 5), taking the proposed sprint scope from 13 to 26 points. Capacity is still unset, so the 15% buffer and sprint commitment need a capacity check during review.

### Current Events architecture — Supabase integration follow-up

Sprint 1 uses a thin fixture-backed slice that filters the existing event collection using one captured `now` value and the selected city. Reuse `FeaturedEventCard` and its horizontal carousel layout; render Current Events immediately above Featured this week and remove active event IDs from Featured while they are current.

For the frontend slice, use one timer for the next event start/end boundary, cancel it when Discover loses focus or the app backgrounds, and recalculate on screen focus and `AppState` returning to active. Do not poll. For Supabase integration, use `timestamptz` instants and a venue IANA timezone; query active events by selected city and visibility/lifecycle using database time (a small `pg_graphql`-exposed SQL function is preferred for a single authoritative clock). Use a location/status/time index. A focused Realtime subscription may invalidate the current-events query when an organizer changes an eligible event's schedule, city, or status; time-boundary timers remain necessary because clock passage does not emit database changes.

Store event starts and ends as absolute instants. Combine organizer-entered local date/time with the venue's IANA timezone when saving, compare timestamps as instants, and display event times in the venue timezone. Resolve the merchant's initial city from foreground GPS against the offline GeoNames catalog; preserve a manual city choice and fall back to Cagayan de Oro when location access or matching fails.

Sort current events by soonest ending, then stable event ID. Current Events takes precedence over Featured this week to prevent duplicate cards. Hide Current Events when its filtered set is empty.

The Sprint 1 implementation tasks are:

1. Add city and venue timezone fields to typed events and fixture data. (frontend)
2. Add pure eligibility, location, sort, and de-duplication helpers with injected `now`. (frontend/QA)
3. Add the Current Events carousel using `FeaturedEventCard`. (frontend)
4. Add focus/foreground rechecks and one cancellable next-boundary timer. (frontend)
5. Verify timezone, boundary, location, lifecycle, empty, and duplicate scenarios. (QA)

For later Supabase integration, use `timestamptz` instants and a venue IANA timezone; query active events by selected city and visibility/lifecycle using database time (a small `pg_graphql`-exposed SQL function is preferred for a single authoritative clock). Add a location/status/time index. A focused Realtime subscription may invalidate the current-events query when an organizer changes an eligible event's schedule, city, or status; time-boundary timers remain necessary because clock passage does not emit database changes.

Combine organizer-entered local date/time with the venue's IANA timezone when saving, compare timestamps as instants, and display event times in the venue timezone. In future Supabase work, use a normalized locations table seeded from the same offline GeoNames catalog and filter by location ID before pagination. The story and Given/When/Then acceptance criteria are in `docs/MVP-Agile-Tracker.md`.

### Sprint 2 - event details and application screens

- Add event detail, fixed application form, submit confirmation, and clear closed/deadline/duplicate/error states.
- Add the signed-out apply gate and merchant sign-in/profile setup screens; after setup, return the merchant to the event they intended to apply to.
- Use local fixtures and app state to validate the screen flow before backend integration.

**Exit:** A merchant can navigate from a discovery card through event review to an application confirmation in the prototype; a signed-out merchant can complete the mocked sign-in/profile setup and resume that flow.

### Sprint 3 - Saved, My Events, and Profile screens

- Add save/unsave and an empty state to Saved.
- Add My Events application list and detail/status timeline, including organizer message and next action.
- Add merchant Profile view/edit and account/role settings UI.
- Continue to use typed local fixtures; keep Saved distinct from applied events.

**Exit:** The merchant-facing screen map and navigation can be reviewed end to end with realistic states.

### Sprint 4 - connect merchant screens to Supabase

- Set up Supabase Auth, merchant profile, event discovery/detail, saved events, application submission, and My Events queries/mutations.
- Add schema, migrations, indexes, RLS tests, pagination, storage policies, and reliable loading/error/offline handling.
- Replace fixture services incrementally while preserving the approved screen behavior.

**Exit:** A signed-in merchant can browse live events, save one, apply, and see their application through RLS-protected data.

### Sprint 5 - organizer publish and application review

- Organizer creates/publishes events and manages applicant decisions/messages.
- Merchant sees the organizer's decision and event instructions in My Events.

**Exit:** The organizer-to-merchant application decision loop works end to end with role permissions.

### Sprint 6 - stalls, payment ledger, updates, and pilot polish

- Upload a static layout, create named stalls, and assign accepted applicants.
- Record installments and show balances/payment history.
- Post event updates and refresh relevant merchant screens.
- Complete accessibility, empty/error/offline states, performance/privacy review, and pilot readiness.

**Exit:** Pilot users can complete the agreed event workflow with the app as the source of truth for applications and coordination.

### After MVP

Run a pilot event, review where users return to Instagram/Google Forms/spreadsheets, fix the biggest friction, then prioritize P1 work. Do not add monetization or advanced marketplace ranking before there is repeat usage.

## 7. Technology recommendation

### Mobile: React Native + Expo + TypeScript

Start with React Native using Expo and TypeScript. Your CV shows substantial React/TypeScript, state-management, Firebase Auth, and frontend product experience, so the core learning can focus on mobile navigation, platform differences, permissions, publishing, and mobile interaction patterns. The React Native docs recommend starting new apps with a framework such as Expo: [React Native environment setup](https://reactnative.dev/docs/environment-setup). Expo documentation: [Expo docs](https://docs.expo.dev/).

### When Flutter would be the better choice

Choose Flutter if you specifically want to build a Dart/Flutter career, need a highly custom interface with consistent rendering, or prefer its widget-based toolkit. Flutter is a strong cross-platform option; its architecture reuses code across operating systems while still interfacing with platform services: [Flutter architectural overview](https://docs.flutter.dev/resources/architectural-overview). For your current resume and goal of delivering a first product quickly, focus on one mobile stack.

### Backend: Supabase

Use Supabase as the main backend: PostgreSQL, Supabase Auth, GraphQL (`pg_graphql`), Row-Level Security, Storage, and focused Realtime subscriptions.

- **Auth:** Supabase Auth with Google sign-in; use Supabase's Expo OAuth/deep-link flow and retain sessions securely.
- **Data:** PostgreSQL tables, foreign keys, indexes, constraints, and generated GraphQL queries/mutations. Use RLS for all exposed tables and storage access.
- **Realtime:** Subscribe only to the signed-in user's application, payment, and event-update changes. Keep push notifications for a later iteration.
- **Files:** Supabase Storage for event cover/layout images; store paths and metadata in PostgreSQL.
- **Custom logic:** Start without a separate Node API. Use SQL constraints/views for simple rules and add a database function or Supabase Edge Function only for trusted multi-step operations or integrations.
- **Keys:** A Supabase publishable key can be included in the app when every exposed table is protected by grants and RLS. Never ship a Supabase secret key; it bypasses RLS.

Supabase GraphQL is generated from the PostgreSQL schema and supports CRUD, relationships, and database authorization. Realtime is a separate API, not a GraphQL subscription. Postgres Changes is adequate for a small pilot; Supabase recommends Broadcast for larger-scale workloads. See [Supabase GraphQL](https://supabase.com/docs/guides/graphql), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), and [Supabase Realtime](https://supabase.com/docs/guides/realtime/subscribing-to-database-changes).

### Recommended choice

**Expo + React Native + TypeScript; Supabase Auth + PostgreSQL + GraphQL + RLS + Storage; narrowly scoped Realtime subscriptions.**

## 8. Initial data model

Use PostgreSQL tables and foreign keys. Supabase Auth owns login identities; public profile tables reference `auth.users.id`. Store PHP money as integer centavos.

- `profiles`: user ID, display name, timestamps.
- `user_roles`: user ID and role (`merchant`, `organizer`), unique per pair.
- `merchant_profiles`: owner user ID, business name, category, description, contact, optional social link.
- `saved_events`: merchant profile, event, and saved timestamp; unique merchant/event pair and owner-only RLS.
- `organizer_profiles`: owner user ID, organizer name, contact.
- `events`: organizer profile, title/description, venue/address, city/location, start/end/deadline (`timestamptz`), venue IANA timezone, accepted categories, capacity, fee/currency, rules/instructions, cover/layout storage path, lifecycle, timestamps. Index `(city, status, start_at, end_at)` for location-scoped discovery; use an end-time-leading partial index if query plans show it benefits the active-event predicate.
- `applications`: event, merchant profile, status, merchant-visible message, timestamps. Enforce a unique event/merchant pair.
- `application_notes`: application, organizer-only note, author, timestamp; RLS allows only the event owner.
- `stalls`: event, label, location note, status; unique event/label.
- `stall_assignments`: stall, application, assigning organizer, assigned/released timestamps. Enforce one active assignment per stall and application.
- `payment_entries`: application, amount in centavos, currency, payment/adjustment type, adjustment direction/reason, method/reference, author, timestamp.
- `event_updates`: event, author, text, timestamp.

Important indexes: events by status/date; saved events by merchant/save time; applications by event/status/date; unique event/merchant application; payments by application/time; updates by event/time; stalls by event/label. Keep unbounded activity histories in their own rows rather than embedding them in events.

## 9. Permissions and trust requirements

- A merchant may read and edit their own profile and their own applications; they may read event information published to the public and updates/stall/payment records attached to their own accepted or active application.
- An organizer may manage only events owned by their organizer profile and applications/stalls/payments for those events.
- Public event browsing must never reveal merchant contact details, organizer-only notes, or individual payment entries.
- Verify all authorization on the API, not only by hiding UI controls.
- Record who changed an application status, stall, or payment ledger entry and when.
- Use validation on all inputs, rate limit authentication-sensitive and submission endpoints, and avoid storing card/bank credentials.
- Make payment wording clear: `Recorded by organizer` until integrated payment processing is deliberately designed.

## 10. Minimal UX direction

- Use a bottom tab bar for the merchant's primary areas: Home, Saved, My Events, Profile. Open Search as a separate screen from Home.
- Organizer home should focus on upcoming events and application tasks; event management can use an event-specific tab group.
- Keep event cards scannable: date, location, categories, fee, deadline, and status.
- Show application status as both a concise label and a plain-language next step.
- Use large touch targets, readable contrast, clear Philippine peso formatting, and a simple date/time format.
- Make empty states useful: explain what to do next and provide one primary action.
- Preserve organizer notes and internal decision rationale as private.

## 11. Portfolio and launch deliverables

- Public project README with the problem, user research summary, feature scope, architecture diagram, data model, setup instructions, and screenshots.
- Short demo video showing one full merchant journey and one organizer journey.
- Seeded demo account/data so reviewers can explore without real merchant information.
- App store / Play listing with accurate screenshots and a privacy policy.
- A short case study documenting decisions, changes from pilot feedback, and what you would build next.
- Separate real user data from demo data; do not show real contact/payment details in portfolio screenshots.

## 12. Success measures

Measure these during the pilot before adding more features:

- Number of pilot organizers who publish a real event.
- Percentage of applications submitted and reviewed in the app.
- Median time from application submission to organizer decision.
- Percentage of applicants who can find their status and instructions without asking in chat.
- Organizer-reported time spent on signup and payment tracking compared with the old process.
- Merchant and organizer repeat use for the next event.
- Number and type of support issues or confusing states.

## 13. Decisions to confirm during discovery

1. Do organizers require approval of merchants before event details are public?
2. Which fields are mandatory for an application, and do different events need custom questions?
3. Which applicant counts, if any, do organizers need in their private event dashboard? Do not expose these counts to merchants during the MVP.
4. What evidence is enough for organizers to mark a payment received?
5. Should merchants be able to withdraw or edit an application before the deadline?
6. Who can see event updates: all applicants, accepted merchants, or both?
7. Is mobile-only organizer management sufficient for the pilot, or is a small web console needed for bulk review and layout setup?
8. Which one organizer and event can serve as the pilot?

### How useful is early interest?

Ask organizers what would justify committing to a date. Would a total count be enough, or would they need a mix of merchant categories? Ask merchants which details they need before responding, especially the approximate venue and expected fee.

For each confirmed date range, compare the businesses interested when applications opened with the subset that applied and the subset that secured a spot. Record proposals that did not proceed separately. Use the results to assess whether interest helps predict participation before adopting a target as a default.

## References

- [React Native environment setup](https://reactnative.dev/docs/environment-setup)
- [Expo documentation](https://docs.expo.dev/)
- [Flutter architectural overview](https://docs.flutter.dev/resources/architectural-overview)
- [Supabase React Native Auth quickstart](https://supabase.com/docs/guides/auth/quickstarts/react-native)
- [Supabase GraphQL](https://supabase.com/docs/guides/graphql)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase Realtime database changes](https://supabase.com/docs/guides/realtime/subscribing-to-database-changes)
- [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)
