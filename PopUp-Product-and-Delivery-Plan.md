# PopUp: Product and Delivery Plan

**Working title:** PopUp  
**Product:** A local popup market platform connecting event organizers and small merchants  
**Initial market:** Cagayan de Oro, Philippines (a starting assumption based on the founder's CV)  
**Document status:** Product discovery and MVP plan  
**Last updated:** December 18, 2026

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
- Sign up and sign in with Google; support email sign-in as a fallback if pilot users need it.
- Choose or add Merchant and Organizer roles.
- Merchant profile: business name, description, category (food, drinks, non-food), contact details, logo/photo, social link, and portfolio/setup photos.
- Organizer profile: organizer name, description, contact details, and profile image.
- Edit profile and sign out.

**Event discovery and details**
- Browse published upcoming events, ordered by date.
- Filter by date and merchant category fit; search by event name or location.
- Event detail: title, dates and hours, venue/address, organizer, application deadline, categories accepted, capacity, rental price, rules, setup instructions, event photos, and application count/status summary.
- Clear event lifecycle: draft, published, closed, completed, cancelled.

**Applications**
- Merchant applies to an event using their saved profile and answers event-specific questions.
- Merchant can see own application status: submitted, under review, accepted, waitlisted, on hold, declined, or withdrawn.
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
- Saved events, calendar export, and merchant portfolio sharing link.
- Email notifications and transactional templates.

### P2 - growth and revenue experiments

- Organizer paid plans, per-event fees, promoted listings, or optional merchant discovery boosts.
- Verified organizer profiles and trust indicators.
- In-app payments only after validating demand, payment provider availability, fees, refunds, disputes, and local requirements.
- Multi-city discovery, analytics, recommendation, and sponsor tools.

Do not choose a revenue model until organizer and merchant interviews identify who receives enough value to pay and what existing costs the product replaces.

## 5. Suggested user journeys

### Merchant applies

1. Open event discovery and filter by date/category.
2. Review the event, rules, cost, and application deadline.
3. Create or confirm merchant profile and answer event questions.
4. Submit and see a timestamped confirmation with status `Submitted`.
5. Get an update when the organizer changes status.
6. If accepted, review stall assignment, instructions, amount due, recorded installments, and remaining balance.
7. After the event, view participation history and optionally add setup photos.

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

### Sprint 0 - discovery and setup

- Interview organizers and merchants; map current process.
- Confirm first pilot organizer, event, categories, and operating rules.
- Create low-fidelity flows and clickable screens for discovery, event details, application review, status, stall assignment, and payment ledger.
- Set up repository, issue board, environments, code style, and a short README.
- Define data handling, account roles, and who can see private applications/payment records.

**Exit:** One organizer confirms the end-to-end pilot workflow; main screens and acceptance criteria are agreed.

### Sprint 1 - foundation and authentication

- Expo React Native app with TypeScript, navigation, theme, loading/error/empty states.
- Supabase project, Postgres schema, migrations, and Google sign-in.
- RLS policies for user roles, profile ownership, and private event/application data.
- User profile and role setup.

**Exit:** A user can sign in, create a profile, and access only rows allowed by tested RLS policies for their role.

### Sprint 2 - organizer event publishing

- Organizer profile and event create/edit/draft/publish.
- Event list and event details for merchants.
- Image uploads for event cover and rules/layout preview.

**Exit:** An organizer can publish an event and a signed-in merchant can find and inspect it.

### Sprint 3 - merchant application and organizer review

- Merchant profile and event application form.
- Duplicate application handling.
- Organizer applicant list, filtering, and status changes with notes/messages.
- Merchant application status view.

**Exit:** Apply-to-decision workflow works end to end with correct role permissions.

### Sprint 4 - stalls and payment ledger

- Upload layout image and create named stalls.
- Assign accepted applicants to stalls and show assignments to merchants.
- Record installments, calculate balances, and show payment history.

**Exit:** A pilot organizer can assign stalls and record a deposit/final payment; merchant sees a consistent balance.

### Sprint 5 - updates, history, and pilot polish

- Event updates and relevant realtime refresh.
- Activity history for status, stalls, and payment records.
- Accessibility, empty/error states, performance, privacy review, and feedback fixes.
- Prepare store listing assets, privacy policy, support contact, demo data, and portfolio README/video.

**Exit:** Pilot users can complete the agreed workflow without a spreadsheet/chat being the source of truth for these core steps.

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
- `organizer_profiles`: owner user ID, organizer name, contact.
- `events`: organizer profile, title/description, venue/address, start/end/deadline, accepted categories, capacity, fee/currency, rules/instructions, cover/layout storage path, lifecycle, timestamps.
- `applications`: event, merchant profile, status, merchant-visible message, timestamps. Enforce a unique event/merchant pair.
- `application_notes`: application, organizer-only note, author, timestamp; RLS allows only the event owner.
- `stalls`: event, label, location note, status; unique event/label.
- `stall_assignments`: stall, application, assigning organizer, assigned/released timestamps. Enforce one active assignment per stall and application.
- `payment_entries`: application, amount in centavos, currency, payment/adjustment type, adjustment direction/reason, method/reference, author, timestamp.
- `event_updates`: event, author, text, timestamp.

Important indexes: events by status/date; applications by event/status/date; unique event/merchant application; payments by application/time; updates by event/time; stalls by event/label. Keep unbounded activity histories in their own rows rather than embedding them in events.

## 9. Permissions and trust requirements

- A merchant may read and edit their own profile and their own applications; they may read event information published to the public and updates/stall/payment records attached to their own accepted or active application.
- An organizer may manage only events owned by their organizer profile and applications/stalls/payments for those events.
- Public event browsing must never reveal merchant contact details, organizer-only notes, or individual payment entries.
- Verify all authorization on the API, not only by hiding UI controls.
- Record who changed an application status, stall, or payment ledger entry and when.
- Use validation on all inputs, rate limit authentication-sensitive and submission endpoints, and avoid storing card/bank credentials.
- Make payment wording clear: `Recorded by organizer` until integrated payment processing is deliberately designed.

## 10. Minimal UX direction

- Use a bottom tab bar for the merchant's primary areas: Discover, My Applications, Saved/History, Profile.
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
3. Do organizers need a public application count, or should counts be hidden until selection closes?
4. What evidence is enough for organizers to mark a payment received?
5. Should merchants be able to withdraw or edit an application before the deadline?
6. Who can see event updates: all applicants, accepted merchants, or both?
7. Is mobile-only organizer management sufficient for the pilot, or is a small web console needed for bulk review and layout setup?
8. Which one organizer and event can serve as the pilot?

## References

- [React Native environment setup](https://reactnative.dev/docs/environment-setup)
- [Expo documentation](https://docs.expo.dev/)
- [Flutter architectural overview](https://docs.flutter.dev/resources/architectural-overview)
- [Supabase React Native Auth quickstart](https://supabase.com/docs/guides/auth/quickstarts/react-native)
- [Supabase GraphQL](https://supabase.com/docs/guides/graphql)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase Realtime database changes](https://supabase.com/docs/guides/realtime/subscribing-to-database-changes)
- [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)
