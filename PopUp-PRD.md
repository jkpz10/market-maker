# Market Maker · Product requirements

**Version 2.2 · MVP scope and App Store readiness · iOS and Android**

A Philippine pop-up organizer should be able to run two overlapping markets from one phone. At any point they should know who applied, who needs a permit, who can pay next and where each confirmed merchant will set up. A merchant should be able to find an opening without a personal invitation. An attendee should be able to plan a visit.

[Weekly goals and branches](docs/SPRINT_TRACKER.md) · [User stories and acceptance tests](docs/MVP-Agile-Tracker.md) · [Git workflow](docs/GIT_FLOW.md)

## 1. What the organizer can do on market day

A coffee cart applies for Saturday and prefers A1. The organizer checks the equipment list, accepts the application and invites the cart to pay. After confirming a ₱500 transfer against ₱1,500 rent, the organizer assigns A3 in the same section. The merchant sees ₱1,000 due and can ask a question under the Saturday arrival notice.

| What the host checks | Saturday market | Sunday market |
|---|---|---|
| Section A | 10 secured of 10, waitlist open before cutoff | 7 secured of 10, 3 openings |
| Stall | Preferred A1, assigned A3 | A3 still available |
| Rental record | ₱500 verified, ₱1,000 due | No payment carried over |
| Arrival notice | Saturday participants see the reply | No Saturday message or unread badge |

Today the organizer pieces together forms, spreadsheets, floor plans and social messages. Test whether a dashboard with actionable counts can replace this reconciliation. Tap a count to open the affected records in that event. Keep the event name, date and venue visible during decisions, payment entry and posting.

## 2. Audiences and access

| Person | Capabilities | Boundary |
|---|---|---|
| Attendee | Browse active and upcoming events, view participating brands, save visits and get directions | Public profiles and aggregate availability only |
| Merchant | Reuse a business profile, express or withdraw interest, apply, track status, view invitations and join accepted-event threads | Own applications, documents, decisions, balances and authorized threads |
| Organizer | Draft, copy and manage events, configure forms, review merchants and coordinate participants | Own markets only. Publishing requires a verified organizer profile |
| Reviewer | Review a verification request and record a decision | Trusted access separate from the applicant. No self-verification |

One account can act as both merchant and organizer. Role switching changes navigation. Authorization follows the authenticated account and resource ownership. Keep public browsing available before sign-in. For protected actions, return to the intended event after Google or Sign in with Apple and required profile setup. Show pending verification and allow draft work during review.

## 3. Shipped baseline and new screens

**Sprint 1 stays intact.** Keep the existing cards, spacing, bright image fallbacks, favorites, location handling and keyboard behavior. The initial release of these screens uses fixtures. Shared saved visits and live records have their own stories.

| Regression surface | Preserve |
|---|---|
| Discover | Current Events above multiple Featured This Week cards. Show three Coming Up cards initially and paginate without duplicates. |
| Current Events | Use start ≤ now < end, including multi-day markets. Order by soonest ending, omit duplicates from Featured and hide empty sections. Recheck on time boundaries, focus and foreground. |
| Location | Foreground permission, nearest supported Philippine city from offline GeoNames, Cagayan de Oro fallback and persisted manual country → region → city selection. |
| Search | Submit a nonblank keyword by arrow or keyboard, preserve it on the separate results screen, show totals, six initial results and pagination. Search by event, organizer or location. |
| Filters | Keep category, inclusive custom dates, Today, Tomorrow, Saturday–Sunday and Next 7 Days in the selected city's time zone. Match overlapping schedules and exclude expired events. |

**Event duration.** Organizers can run a single-day or multi-day market of any valid duration, including four-day markets and longer events. Each event has an independent start date/time, end date/time and venue time zone. Display the date range on event cards and the full schedule in details. Keep the same event active from its start until its final end time and searchable for overlapping dates. Applications close at the earlier of the deadline and first start.

Use the existing minimal NativeWind design, safe areas, accessible controls, readable status text and peso formatting. Show loading, empty, retry and offline states. Preserve drafts after failed requests. Distinguish stale availability from a confirmed action.

### Sprint 1.5 · Navigation and role foundation

**Goal.** Start signed out, find a market, save it as an attendee, then switch to a merchant profile and inspect an application for that same market. Test this on a phone with fictional accounts and a shared local event list. Keep the shipped Discover and Search designs.

| Workspace | Home and bottom tabs | First useful journey |
|---|---|---|
| Guest | Discover · Sign in | Browse without a prompt → search or tap a card → public event details → Back to the same results. Save or Apply opens mock sign-in. |
| Attendee | Discover · Saved · Profile | Save from a card or details → reopen from Saved → remove the bookmark. Profile offers merchant setup or switching when available. |
| Merchant, supplier or caterer | Discover · Saved · My Events · Profile | Open a future event → check eligibility → preview the application. My Events → seeded application → status, next action and business profile. Suppliers and caterers use the merchant flow. |
| Organizer, starting Sprint 2 | Dashboard · Events · Updates · Profile | Switch to a host profile → choose a market → filter its tasks → inspect its roster. Add management screens as their stories land. |

The table describes destination tabs. Show only working destinations. Sprint 1.5 includes the first three rows. Keep organizer tools out of these tabs. The shared Profile screen lists eligible workspaces, the active identity and Sign out. Include account settings with privacy, support and a simulated account deletion flow in S1.5B. A guest is a signed-out state. An attendee can use a personal profile without creating a business.

**Mock account flow.** Offer a personal-only account and a second account with personal and merchant workspaces. For Apply, require a merchant profile. Let an attendee complete a minimal mock business setup or cancel. Restore the intended event and action once after sign-in or setup. If registration closed meanwhile, explain why. Cancelling returns to the original view without a save or application. Do not request real credentials or submit an application in this sprint.

**Navigation contract.** Keep one shared Expo Router stack for Discover, Search, location, date filters and event details. Use the event ID to load the same record from any entry. Keep the search text, city, filters and scroll position on Back. Select tabs from the active workspace. A direct link must pass the same role and ownership checks as a tap. Remember the last eligible workspace per mock account. On switch or sign-out reset the private navigation stack, hide stale content and fall back to Discover if the destination is unavailable. These guards simulate access until server authorization in S18–S26.

**Shared event details.** Everyone sees the venue, organizer, schedule, public counts, categories, fees and rules. Guests can start sign-in. Attendees can save and start merchant setup. Merchants see Apply for open intake, a waitlist option when appropriate, or View application for their own existing record. Active markets remain viewable with registration closed. Starting with the organizer stories, owners manage their own market instead of applying to it. Never expose another applicant's records in public details.

#### Mock event list for the walkthrough

Reuse the Sprint 1 event model and eligibility helpers. Seed stable IDs and dates relative to a controllable clock. This example uses Wednesday at noon in Cagayan de Oro, Asia/Manila. Use the same IDs in Search, Saved, details and My Events.

| Discover section | Example fixtures | Expected behavior |
|---|---|---|
| Current Events | Carmen Lunch Market, 10 am–2 pm today. Riverfront Bazaar, Tuesday–Friday (four days). | Both are active. Lunch Market disappears at 2 pm. Neither repeats in Featured. |
| Featured This Week | Friday Makers Night and Sunday Coffee Fair | Both appear in the weekly carousel. Seed an existing merchant application for Friday and leave Sunday open. |
| Coming Up | The two future markets above plus five next-week events across food, drinks and crafts | Show three initially and the rest on scroll. Give all seven a common searchable organizer to exercise six results then pagination. |
| Exclusion cases | A past market, a cancelled market, a draft and a different-city market | None appear in the selected city's public lists. A city with no matches has a clear empty state. |

Use bright placeholders for missing covers. Test empty, loading, failure and retry states. Keep bookmarks per mock account, shared between its personal and merchant views during the session. Saving never creates an application. Profile switching does not transfer applications to another business.

**Handoff.** S02 adds the organizer entry and dashboard. S07–S09 extend the business profile, application preview and status screens with editable equipment, stall choice, permits and submission. S16–S17 extend public details and Saved with brand portfolios, persistent visits, cancellation notices and directions. S18 connects real sign-in. Keep the mock chooser out of release builds.

### Organizer workspace

1. Open Events and switch between markets. Filter by pending review, missing permit, outstanding balance, unassigned stall or unread update. Empty and failure states stay scoped to the selected market.
2. Create, edit or copy a draft. Capture title, cover, venue address and map pin, independent local start and end dates/times (including multi-day spans), deadline, accepted categories, rental fee, required downpayment, rules and setup instructions. Copy reusable settings without applicants, files submitted by merchants, transactions, assignments or messages.
3. Preview and publish as a verified host. Require the end timestamp to be strictly after the start and reject inconsistent amounts. Keep failed drafts editable. Show a cancellation to affected users and stop further intake.
4. Attach a floor plan and define sections with individually labeled stalls. Keep the venue map for directions separate from this layout. Allow the same label in another event.
5. Choose profile fields, short text, choices and required files. Preview the merchant form. Version changes so earlier answers retain their original meaning.

For S04, preview the content rules and mock listing report and moderation workflow before the live publishing story.

### One event per weekend

Treat each independently bookable date range as one event. For example, December 18–20 is one three-day pop-up. For December 25–27, the organizer copies the setup into a fresh draft and sets the new dates and deadline.

Merchants choose the weekend in discovery. Show the selected dates on the application and receipt without asking “Which weekend will you join?” again. A business joining both weekends submits two applications. It can be waitlisted for December 18–20 and accepted for December 25–27. Filling or closing either event leaves the other event’s capacity, waitlist and decisions unchanged.

### Merchant interest before confirmation

**Sprint 4.5 · Should Have · Mock workflow.** A verified organizer can open applications directly or first publish **Gathering interest** for one tentative date range and area. Show tentative listings to merchants browsing by date and location. Keep drafts private and attendee discovery limited to confirmed events.

A merchant can select **Interested** or withdraw without completing a form. Count each business once for those dates. A save is a personal bookmark. Only the organizer sees the interest total against an optional positive target, such as **17 of 20 businesses interested**. Show applicants, accepted merchants and remaining slots separately. Interest never changes capacity.

The organizer can wait, close the proposal or confirm the dates and open applications on the same event once the details are complete. Reaching a target leaves the decision with the organizer. Changed dates require fresh confirmation from each business. A copied weekend starts with zero responses.

When applications open, merchants review the final terms and select **Apply**. Interest alone creates no application, waitlist entry, stall hold, payment obligation or access to participant updates.

### Merchant application and review

- Open event details to see host, schedule, location, rules, categories, setup instructions, charges, deadline and section availability. Show aggregate submitted, accepted, waitlisted and secured counts. Total submissions include applications that later change status. Never add those counts together as unique people.
- Reuse business name, category, description, contact email, social links and equipment. Support food, drinks, non-food, suppliers and caterers. Capture equipment name, quantity and declared watts per unit. Organizers handle all calculations and suitability decisions manually.
- Select a preferred stall to identify the requested section. Explain that the organizer assigns the final stall. Review prefilled answers, attach required permits and submit once per business and event. Store an answer snapshot. Failed uploads retain answers and allow retry.
- Show a receipt and the next step in My Events. The organizer can request corrections, accept, waitlist or decline. Timestamp each decision. Allow a merchant to correct or withdraw. Show past participation with this host and filter first-time applicants without giving automatic priority.
- When full, offer waitlist signup until cutoff. The organizer chooses promotions. Close applications and waitlisting at the earlier of deadline and start. Recheck at submission even on a stale form. Keep a published active event visible for visitors.

### Payment invitations, section capacity and assignment

Track these separately so a merchant can be accepted and still waiting for payment instructions.

| Action | Merchant sees | Effect on the selected section |
|---|---|---|
| Apply with preferred A1 | Requested | No place consumed |
| Organizer accepts | Accepted · Wait for payment instructions | No place consumed |
| Organizer invites | Private instructions for direct payment | One active invitation uses one opening |
| Organizer checks outstanding transfers and cancels invitation | Invitation cancelled | Opening available for another invitation |
| Organizer verifies required downpayment | Section secured and balance remaining | Convert one invitation into one secured place |
| Organizer assigns A3 | Preferred A1 and assigned A3 visible separately | Same secured place |
| Organizer verifies remaining rent | Paid in full | No capacity change |

**Openings = section capacity − secured places − active invitations.** With ten places, nine secured and three accepted applicants waiting, the host may invite just one. The other two cannot see payment instructions. While that invitation is active, show zero openings and nine secured. Never treat acceptance as permission to pay.

- Only the event owner chooses recipients and verifies transfers made outside Market Maker. Do not collect money, initiate refunds or auto-expire invitations. Record verified installments in centavos with actor, time, amount and a retry key. Derive Unpaid, Partial or Paid and remaining balance from the ledger.
- Verify the required amount and the active invitation together. A smaller installment can change the balance while the section remains pending. A full payment meeting the requirement also qualifies. Keep corrections traceable. Flag late, conflicting or excess payments for manual review without creating an extra place.
- Assign a unique stall within the secured section after manual review. Preserve the original preference and reassignment history. If the section cannot accommodate the equipment, flag for organizer follow-up before changing the commitment. Withdrawal after payment requires reconciliation before releasing inventory.

### Communication and public discovery

Organizers preview the event and eligible recipients before posting. Accepted merchants and the organizer can read and reply under that event's announcements. Track unread state per participant. Retry without duplicate posts. On withdrawal, revoke access and clear private cached content. In S15, simulate reporting a post or reply and blocking an abusive user. In S25, enforce these controls on the server and apply the same moderation workflow to event threads.

Show participating brands, menu images, sample work and social links on public event pages. Exclude permits, private contacts, financial records and applicant identities. Saved is a list of bookmarked visits, separate from My Events. Support removing saves, reopening after restart, cancellation notices and directions. In S16, simulate reporting portfolio content and in S26 connect the live safety controls.

## 4. Data and integration contract

These are planned records and constraints. Implement migrations with the corresponding live story. Use stable IDs in the mock service and database, UTC instants plus an event time zone, and integer money values.

| Records | Relationships and rules |
|---|---|
| profiles, user_roles, organizer_profiles, merchant_profiles | Link to Supabase Auth identity. Keep verification reviewer, decision and date protected from profile edits. |
| locations, events | Organizer and city references, venue coordinates, publication state, independent start and end timestamps, venue time zone, cutoff, fee and required downpayment. Separate visibility from enrollment. |
| sections, stalls | Section belongs to one event. Each stall belongs to one section. Enforce unique label per event and consistent section references. |
| form_versions, form_fields | Event, version and typed field definitions with required flags. Retain versions used by submissions. |
| applications, answers, equipment, permit_files, decision_history | One application per event and business. Use the selected event ID even when two weekends share a title and venue. Reference submitted version, requested section and preference. Store submitted values separately from mutable profiles. |
| payment_invitations, payment_entries | Reference application, section and actor. Unique active invitation per application. Restrict instructions to recipient and owner. Deduplicate writes by operation key. |
| section_reservations, stall_assignments | One active secured place per application. Enforce same event and section, one active occupant per stall and one final stall per reservation. |
| announcements, replies, read_receipts | Thread inherits event from the parent. Track each reader's progress independently. |
| event_interests | Unique business, event and schedule version. Only the business controls its response. Only the event owner can read totals. Reject stale writes and exclude withdrawn responses. Store the optional target on the event. |
| portfolio_items, saved_events | Public assets are explicitly published. Unique account and event pair for saves. |
| Content reports, moderation decisions, blocks | Restrict reporter identity and reports to authorized reviewers. Record removal and suspension actions. Persist blocks across sessions. |

Index by city/publication/start, organizer/event, event/application state, section/invitation state and event/post time. Return aggregates without granting read access to individual submissions.

### Frontend first, then Supabase

- **Sprint 1.5 and Sprints 2–17.** Keep Expo Router routes thin. Feature hooks call one typed mock service shared across roles. Use fake permits, deterministic IDs, a controllable clock and simulated failures. Seed two overlapping markets, a new cart, returning seller, caterer, unrelated host and competing invitations. Preserve changes across role switches.
- **Sprints 18–26.** Replace one operation at a time with typed Supabase pg_graphql reads and mutations. Use validated inputs, TanStack Query and cursor pagination. Use the Supabase SDK for Auth, Storage and Realtime. Restore sessions securely and clear private caches on logout.
- **Authorization.** Enforce RLS and storage policies for every exposed record. Keep permits private with short-lived access. Define retention and deletion before collecting real files. Validate with unrelated accounts and direct unauthorized requests.
- **Concurrency.** Use database transactions for invitation capacity, verification plus reservation, and final assignment. Recheck ownership and state at write time. Race two clients for one invitation and one stall. Require one success each. Realtime invalidates affected reads after commit. Refetch on reconnect. Never confirm inventory offline.

## 5. Delivery and release evidence

Budget 17 of 20 hours each week for delivery and verification, with three hours for defects and interruptions. Reforecast after Sprints 2 and 3. The revised 27-week baseline after Sprint 1 (18 mock including Sprint 4.5 and 9 live) excludes live interest (S20A, to size after live profiles), additional App Store compliance stories, real-world trial, remediation and store review. Reforecast the affected sprints before commitment and preserve the weekly buffer. Use the same scenarios for mock and live checks. Record evidence separately.

**Trial.** One verified Cagayan de Oro organizer runs two overlapping markets on iOS and Android. Target at least 70% of all applications across channels submitted and reviewed in Market Maker. Compare reconciliation time with a similar prior market. Track fallbacks to forms, spreadsheets and chat, and ask whether the organizer would repeat. Require zero duplicate bookings and zero cross-event disclosures.

### App Store requirements by sprint

These requirements are Must-priority for the first App Store release. Implement the mock experiences during the related frontend stories and complete the live work in the corresponding integration milestone. See the [story acceptance criteria](docs/MVP-Agile-Tracker.md#app-store-compliance-stories).

| Sprint | Requirement | Apple guideline |
|---|---|---|
| S1.5 / S18 | Preserve guest browsing and optional location. Offer equivalent Sign in with Apple alongside Google on iOS, including private email, cancelled sign-in and secure role restoration. Add an easy-to-find in-app Delete account action with confirmation, revocation and deletion of associated data, with transparent retention exceptions. | 4.8, 5.1.1(v), 5.1.5 |
| S04 / S19 | Apply published content rules and filter objectionable event listings before publication. Let users report listings and block abusive users. Provide a private report queue, authorized removal/suspension, timely responses and accessible support contact information. | 1.2, 1.5 |
| S21 | Disclose the purpose of permits and other personal data before collection. Minimize fields, restrict stored documents to authorized parties, and implement documented retention and deletion, including backups and lawful exceptions. | 1.6, 5.1 |
| S11–S12 / S23 | Keep direct payments limited to real-world stall rentals. Clearly disclose fees, instructions, verification and balances. The app records organizer-confirmed transfers. | 3.1.3(e) |
| S15 / S25 | Extend filtering, reporting and blocking to announcements and replies. Prevent abusive interactions, protect reporter identity and enforce event access boundaries. | 1.2 |
| S16 / S26 | Apply the same safety controls to public portfolios and brand images. Verify that account deletion removes associated content and private data across all integrated features, subject to required retention. | 1.2, 5.1.1(v) |

### Release gate

After S26 and its compliance stories, complete the pilot and production-like TestFlight and Google Play internal testing. Before App Store submission, verify all of the following:

- Guest discovery and manual location selection work when permissions are declined. Review permission strings, accessibility (including VoiceOver and text scaling), and supported iPhone and iPad layouts on devices.
- Real sign-in, in-app account deletion, content filtering, reporting, blocking, moderation and support contacts work across the relevant roles. Regression-test Sprint 1 and the complete organizer, merchant and attendee journeys. Fix blocking defects and remove mock sign-in and placeholder records from the production experience.
- Publish an accurate privacy policy accessible in the app and App Store Connect, support URL and contact details. Complete privacy disclosures for the app and its third-party SDKs, the age rating, listing metadata and real screenshots. Document data retention and consent, ensure asset licenses, and request tracking consent only if tracking is introduced.
- Configure the production EAS build, iOS bundle identifier and signing. Verify Apple’s SDK requirements effective at submission time, applicable privacy manifests and approved reasons for covered APIs in the final binary. Validate the production backend, secure data access and the final signed build.
- Provide functional reviewer accounts for attendee, merchant and verified organizer journeys, sample review data, review notes and explanations of real-world rental payments and moderation. Keep the backend reachable throughout review.
- Record acceptance results, resolve blocking defects, obtain repository owner approval before submission and track App Review feedback until a decision. Approval is determined by Apple.

Apple references: [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), [Account deletion](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/), [App privacy details](https://developer.apple.com/app-store/app-privacy-details/), [Third-party SDK requirements](https://developer.apple.com/support/third-party-SDK-requirements/), [Submission requirements](https://developer.apple.com/app-store/submitting/).

**Outside this MVP.** Integrated payments, drag-and-drop floor plans, automatic electrical calculations, branching form logic, general group chat, supplier bidding, paid promotion and SaaS subscriptions. Revisit monetization after repeat use.

## 6. Product references

[Sulpot](https://sulpot.com/) informed local discovery and event communication. [Marketspread](https://marketspread.com/learning/articles/creating-applications/) illustrates reusable applications. [Eventeny](https://help.eventeny.com/en/articles/14743819-assigning-booth-spaces-to-applicants) illustrates booth choice. The trial tests whether a single event dashboard with clear next actions reduces the organizer's work.
