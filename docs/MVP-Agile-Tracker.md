# Market Maker MVP backlog

Sprint 1 shipped. Preserve its [historical board and acceptance criteria](#sprint-1-archive). Use the [PRD](../PopUp-PRD.md) for product rules and the [sprint tracker](SPRINT_TRACKER.md) for current delivery status and Git worktrees.

## Planning rules

- S1.5A–C share one navigation sprint. S02 through S26 identify the weekly stories for Sprints 2 through 26. Sprint 4.5 adds one mock week between S04 and S05. Size live interest separately after S20. Each story states the sprint goal. All start in **Backlog** with owner **unassigned** and no known blockers beyond listed prerequisites. Assign an owner and record new blockers with unblocking actions before commitment.
- Each week allows 17 hours for delivery, QA and review plus 3 hours of buffer (15% of 20 hours). Points are initial Fibonacci estimates. App Store compliance stories are additional Must-priority slices assigned to their related milestones. Reforecast before Ready, scheduling additional weeks as needed. Reforecast after S02 and S03 using actual delivery. Split stories above eight points or beyond capacity before commitment.
- Sprint 1.5 and S02–S17 use one typed mock service, stable IDs, fake documents, switchable identities, controlled time and simulated failures. Test with overlapping Cagayan de Oro markets, separate hosts and repeat stall labels. Keep shipped discovery routes intact.
- S18–S26 repeat the relevant checks against Supabase. Each live slice includes migrations, typed pg_graphql operations, RLS denial tests and device checks. Keep mock and live evidence separate. Follow [Git Flow](GIT_FLOW.md) and record review, tests, deployment to the target environment and verified criteria before Done.

## Sprint 1.5 — Navigation and role foundation

**Goal.** Demonstrate guest discovery, attendee saves and merchant application status on the same mock events without leaking data across accounts. Use the [PRD walkthrough](../PopUp-PRD.md). One week, 8 estimated points, 17 planned hours including review and 3 hours reserved. The estimates assume existing Sprint 1 components. No live authentication, new organizer screens or real submissions.

### S1.5A — Guest discovery

**Must · 3 points** · Depends on Sprint 1

As a guest, I want to explore local markets before signing in so that I can decide which ones interest me.

- **Given** the Wednesday fixtures, **When** I open Discover, **Then** two active markets and two weekly features appear without repeating active cards in Featured.
- **Given** seven future markets, **When** I scroll Coming Up and search their common organizer, **Then** the initial pages contain three and six respectively and load the remaining items once.
- **Given** a filtered search, **When** I inspect an event and go back, **Then** my query, filters, city and position remain intact.
- **Given** an active single-day or multi-day market, **When** I view its card and details, **Then** the schedule displays its actual date range, registration is closed and public information remains visible through the final end time.
- **Given** a failed load, **When** I retry or change city, **Then** the current selection resolves to matching records or a clear empty view.

### S1.5B — Attendee sign-in and saves

**Must · 2 points** · Depends on S1.5A

As an attendee, I want to resume my chosen action after mock sign-in so that I can save a visit without starting over.

- **Given** a guest taps Save, **When** mock sign-in succeeds, **Then** the same event is saved once and attendee tabs show Discover, Saved and Profile.
- **Given** a pending sign-in, **When** I cancel, **Then** I return to the same event without changes.
- **Given** a bookmark, **When** I reopen it from Saved and remove it, **Then** the card and details agree and no application exists.
- **Given** a second account, **When** I sign out and switch users, **Then** the previous list and private history are inaccessible even with Back.
- **Given** mock Profile settings, **When** I open privacy, support or Delete account, **Then** the intended flow is available with simulated confirmation and cancellation.

### S1.5C — Merchant workspace

**Must · 3 points** · Depends on S1.5B

As a merchant or supplier, I want to switch from personal browsing to my business so that I can preview opportunities and check my applications.

- **Given** an attendee chooses Apply, **When** mock business setup completes, **Then** the event reopens at the preview without submission. If intake closed, the preview stays blocked.
- **Given** a merchant workspace, **When** I open My Events, **Then** I see the seeded Friday application and next step while Sunday remains available for preview.
- **Given** a dual-role account, **When** I restore the session, **Then** the last eligible workspace returns and saves remain separate from business applications.
- **Given** a guest or attendee, **When** I follow a private application link or navigate back after switching, **Then** no merchant data appears and the app offers a safe return.

### Candidate tasks

| Story | Task | Skill | Depends on | Hours |
|---|---|---|---|---:|
| S1.5A | Seed the PRD examples and exclusion cases | frontend | Sprint 1 event helpers | 2 |
| S1.5A | Connect guest navigation and public details to both lists | frontend | Fixtures | 2 |
| S1.5A | Check pagination, clock changes, retry and Back | QA | Details | 1 |
| S1.5B | Create mock identities, sign-in, return action and logout | frontend | Guest routes | 2 |
| S1.5B | Share session bookmarks across cards and Saved | frontend | Mock identities | 2 |
| S1.5B | Verify cancellation, isolation and empty saves | QA | Saved | 1 |
| S1.5C | Add Profile, mock setup, switching and private route guards | frontend | Mock identities | 3 |
| S1.5C | Connect application preview and seeded My Events status | frontend | Merchant workspace | 2 |
| S1.5C | Review all three journeys on iOS and Android and record evidence | QA | All screens | 2 |

## Sprint 2 delivery plan

S02 is the parent sprint goal with two independently reviewed slices, S02A and S02B. See the [implementation plan](SPRINT_2_PLAN.md) for agent assignments, dependencies and verification. The sprint has 5 points, 17 planned hours and 3 reserved hours.

| Story | Task | Owner | Depends on | Hours |
|---|---|---|---|---:|
| S02A | Mock organizer identity, owned events, workspace routing, event selection and guard checks | Organizer workspace agent | S1.5A–C | 5 |
| S02B | Event-scoped fixture rosters, metric filters, empty, error and delayed-response checks | Organizer dashboard agent | S02A | 7 |
| S02 | Integration, discovery regression, iOS/Android accessibility and review evidence | MVP technical lead | S02A–B | 5 |
| S02 | Contingency | MVP technical lead | As needed | 3 |

## Working screens with mock data

### S02 — Organizer dashboard

**Must · 5 points** · Depends on S1.5A–C

As an organizer, I want to switch between event dashboards so that I can find who needs action.

- **Given** two overlapping markets, **When** I switch markets, **Then** all counts and names change together.
- **Given** missing permits, balances and pending stalls, **When** I tap a count, **Then** the list matches that event and count.
- **Given** a failed fetch, **When** I retry, **Then** loading resolves to the selected event’s data or its empty state.
- **Given** a delayed Saturday response, **When** Sunday opens first, **Then** Saturday never replaces Sunday.
- **Given** two weekends, **When** I switch dashboards, **Then** seeded counts for interested businesses, applicants, accepted merchants and remaining slots stay separate. Interest and acceptance alone leave capacity unchanged.

### S03 — Draft a market

**Must · 5 points** · Depends on S02

As an organizer, I want to save and reuse drafts so that I can plan repeat events faster.

- **Given** a new draft, **When** I enter venue, map pin, schedule, rules, categories, fee and downpayment, **Then** reopening restores every field.
- **Given** an existing event, **When** I copy it, **Then** the draft excludes merchants, payments and posts.
- **Given** a same-day or multi-day schedule (including at least four calendar days), **When** I save and reopen the draft, **Then** its independent start and end dates/times and venue time zone are preserved.
- **Given** an end at or before the start, **When** I save, **Then** the form explains the error and retains edits.
- **Given** December 18–20, **When** I copy the event for December 25–27, **Then** I set fresh dates and a deadline on a new event ID with no interest, applications or bookings. The interest target may be blank or a positive whole number.

### S04 — Verified publishing

**Must · 5 points** · Depends on S03

As an organizer, I want to preview and publish after verification so that merchants can discover my market.

- **Given** a pending profile, **When** I request review, **Then** the draft remains editable and publishing stays blocked.
- **Given** a verified profile, **When** I publish a previewed draft, **Then** only the selected event becomes visible.
- **Given** a failed publish, **When** I retry, **Then** the draft produces one listing.
- **Given** a mock objectionable listing or report, **When** I use the safety controls, **Then** publication is held or a simulated report reaches the authorized reviewer.
- **Given** a verified organizer, **When** I preview publication, **Then** I can open applications directly or choose Gathering interest with tentative dates and an area. Both paths require verification and moderation.

### S04.5 — Merchant interest (Sprint 4.5)

**Should · 5 points** · Depends on S04 · Mock data

As an organizer, I want to compare interest across proposed weekends so I can decide which dates to confirm. As a merchant, I want to signal availability before filling out an application.

- **Given** a tentative listing, **When** merchants search by area and date, **Then** they see Gathering interest and Interested. Private drafts remain hidden and attendee discovery excludes tentative listings.
- **Given** one business, **When** it taps Interested twice or retries, **Then** it counts once for that event. Withdrawal removes one response. A failed change retains the last saved state and offers retry. Saves never affect interest.
- **Given** a target of 20, **When** the count moves from 19 to 20, **Then** the organizer sees progress and can wait, confirm or close. With no target, show the count alone. Only the organizer can proceed.
- **Given** a change of dates, **When** the new dates appear, **Then** only reconfirmed responses count. Closing stops responses. Other weekends remain independent.
- **Given** confirmed details, **When** the organizer opens applications, **Then** the same listing shows Apply. Demonstrate the handoff only. S08–S09 handle actual submission. Interest grants no application, waitlist entry, stall, payment invitation or access to private updates.

| Mock delivery and evidence | Hours |
| --- | ---: |
| Model two weekends, responses, failures and date changes | 3 |
| Merchant discovery, interest and withdrawal | 4 |
| Organizer progress, confirmation and closure | 4 |
| Test retries, role boundaries and weekend isolation on iOS and Android | 4 |
| Review and record a walkthrough from 19 to 20 and back to 19 | 2 |

Reserve the remaining 3 hours as buffer. S05 can proceed independently.

### S05 — Venue plan

**Must · 5 points** · Depends on S03

As an organizer, I want to group numbered stalls into sections so that I can show capacity.

- **Given** a layout image, **When** I add sections and stalls, **Then** the plan and numbered list agree.
- **Given** A1 in Saturday’s market, **When** I reuse A1 on Sunday, **Then** both markets keep separate assignments.
- **Given** an existing A1, **When** I repeat A1 within its event, **Then** the duplicate is rejected.

### S06 — Form builder

**Must · 5 points** · Depends on S03

As an organizer, I want to choose my registration questions so that I can replace external forms.

- **Given** profile fields, text and choices, **When** I preview, **Then** the form matches the selected fields.
- **Given** a required permit, **When** I preview, **Then** the upload is marked required.
- **Given** an existing submission, **When** I edit the form, **Then** the old version still displays the original answers.
- **Given** a weekend listing, **When** I preview its form, **Then** the dates appear once without a weekend question. The organizer can request a category, business logo, product and booth photos, and agreement acknowledgments.

### S07 — Reusable profile

**Must · 5 points** · Depends on S06

As a merchant, I want to prefill my details and equipment so that I can avoid repeated data entry.

- **Given** a supplier or caterer profile, **When** I start a form, **Then** business name, category and email prefill.
- **Given** two 600 W devices, **When** I preview, **Then** the equipment name, quantity and watts per item appear without totals or electrical checks.
- **Given** a submitted profile snapshot, **When** I edit my profile, **Then** the earlier submission stays unchanged.
- **Given** a requested social handle and equipment list, **When** I reuse my profile, **Then** I can review the handle and declared wattage before submitting.

### S08 — Stall preference

**Must · 5 points** · Depends on S05, S07

As a merchant, I want to choose a preferred stall during application so that I can request the right section.

- **Given** a published market, **When** I open details, **Then** I see the venue map, rules, fees, cutoff and counts.
- **Given** a preference for A1, **When** I review, **Then** Section A appears with a notice that the organizer assigns the final stall.
- **Given** another preference for A1, **When** I choose it too, **Then** neither application locks A1.
- **Given** two weekend layouts, **When** I open a listing, **Then** I see that weekend’s booth options, fee, inclusions and power limit where supplied.

### S09 — Application receipt

**Must · 8 points** · Depends on S08

As a merchant, I want to submit permits and view My Events so that I can track the next step.

- **Given** a required permit, **When** its upload fails, **Then** answers remain editable and submission stays blocked.
- **Given** a successful upload, **When** I retry submission, **Then** My Events shows a single receipt and status.
- **Given** an open form, **When** the deadline or event start arrives first, **Then** intake closes while active public details remain visible.
- **Given** a business applying to both weekends, **When** I open My Events, **Then** each receipt shows its own dates and status.

### S10 — Review queue

**Must · 5 points** · Depends on S09

As an organizer, I want to review and decide on applications so that I can manage a balanced roster.

- **Given** prior event participation, **When** I filter by category and first-time status, **Then** history is specific to my organization.
- **Given** an incomplete answer, **When** I request edits, **Then** the merchant sees what to correct.
- **Given** a pending request, **When** I accept or decline, **Then** My Events shows the decision and acceptance leaves the section pending.
- **Given** a failed decision, **When** I reopen the queue, **Then** the last saved status remains.
- **Given** two weekend queues, **When** I accept a business for one weekend, **Then** its other application and both events’ secured counts stay unchanged.

### S11 — Waitlist and invitations

**Must · 8 points** · Depends on S10

As an organizer, I want to control promotions and invitations so that I can avoid asking too many merchants to pay.

- **Given** a full event, **When** a merchant opens registration, **Then** waitlisting appears automatically until cutoff.
- **Given** a withdrawal before payment, **When** I promote a waitlisted merchant, **Then** acceptance alone grants no secured place.
- **Given** one opening and three accepted merchants, **When** I invite one, **Then** only that merchant sees payment instructions and another invitation is blocked.
- **Given** an outstanding invitation, **When** I check for transfers and cancel it, **Then** I can invite a replacement.

### S12 — Rental records

**Must · 8 points** · Depends on S11

As an organizer, I want to verify direct payments so that I can secure sections and track balances.

- **Given** an invited merchant owing ₱1,500, **When** I verify the required ₱500 downpayment, **Then** Section A is secured once and both parties see Partial with ₱1,000 due.
- **Given** a final installment, **When** I retry verification, **Then** the balance reaches zero once and shows Paid.
- **Given** a cancelled invitation, **When** a late payment arrives, **Then** the organizer sees a conflict without an extra booking.
- **Given** a mistaken entry, **When** I record a correction, **Then** history retains the original and the balance reflects the adjustment.

### S13 — Final assignment

**Must · 5 points** · Depends on S12

As an organizer, I want to assign the final stall manually so that I can account for equipment needs.

- **Given** a secured Section A, **When** I review equipment and assign A3, **Then** the merchant sees preferred A1 and final A3 separately.
- **Given** an occupied A3, **When** I attempt another assignment, **Then** the original occupant remains.
- **Given** an unsecured section, **When** I try assigning a stall, **Then** the action is blocked.

### S14 — Announcements

**Must · 5 points** · Depends on S10

As an organizer, I want to preview recipients and post updates so that I can reach the right participants.

- **Given** a Saturday notice, **When** I preview, **Then** only accepted Saturday merchants appear.
- **Given** a failed send, **When** I retry, **Then** the retained draft publishes once.
- **Given** two events, **When** I post to one, **Then** the other event’s feed stays unchanged.

### S15 — Threaded replies

**Must · 5 points** · Depends on S14

As a merchant, I want to reply beneath announcements so that my questions keep their context.

- **Given** two posts, **When** I reply to one, **Then** the reply appears only under that post.
- **Given** an unread reply, **When** I open the thread, **Then** my unread count updates independently.
- **Given** a nonparticipant, **When** they open a thread link, **Then** reading and replying are blocked.
- **Given** an abusive mock reply, **When** I report it or block the author, **Then** I see confirmation and the simulated safety state is applied.

### S16 — Brand showcase

**Should · 5 points** · Depends on S08

As an attendee, I want to browse participating businesses so that I can plan what to try.

- **Given** a listed brand, **When** I open its profile, **Then** I see public menu, work samples and social links.
- **Given** a merchant with private records, **When** I browse public details, **Then** permits, private contacts and payments are absent.
- **Given** a missing photo, **When** I view the brand, **Then** a placeholder keeps the listing legible.
- **Given** inappropriate mock portfolio content, **When** I report it, **Then** the correct portfolio item is identified and a simulated report is confirmed.

### S17 — Saved visits

**Should · 5 points** · Depends on S1.5B and S16

As an attendee, I want to save events and get directions so that I can plan a visit.

- **Given** a saved event, **When** I restart, **Then** Saved restores it without creating an application.
- **Given** a cancellation, **When** I return to Saved, **Then** the event shows its cancelled status.
- **Given** a venue pin, **When** I request directions, **Then** the destination matches the event.
- **Given** an unavailable map app, **When** I request directions, **Then** the address remains readable.

## Live Supabase integration


### S18 — Account access

**Must · 8 points** · Depends on S17, test Supabase project

As an account holder, I want to restore my signed-in session so that I can resume authorized work.

- **Given** a valid session, **When** I relaunch, **Then** my roles return.
- **Given** a signed-out user, **When** another user signs in, **Then** private caches from the prior account are absent.
- **Given** an unverified organizer, **When** they attempt self-verification, **Then** the server rejects it.

### S19 — Publishing permissions

**Must · 8 points** · Depends on S04, S18

As a verified organizer, I want to publish from my account so that my event reaches real users.

- **Given** a pending request, **When** an authorized reviewer approves it, **Then** the owner can publish.
- **Given** an unverified account, **When** it bypasses the UI, **Then** the database rejects publication.
- **Given** a published market, **When** another organizer tries editing it, **Then** the listing stays unchanged.

### S20 — Connected forms

**Must · 8 points** · Depends on S05–S08, S19

As a merchant, I want to load a saved profile and live form so that I can apply with current requirements.

- **Given** a published event, **When** I open it on another device, **Then** the venue, sections and current form match.
- **Given** a saved profile, **When** I start an application, **Then** eligible answers prefill.
- **Given** a different organizer, **When** they attempt a form edit, **Then** the server rejects the write.

### S20A — Live merchant interest

**Should · Estimate separately before Ready** · Depends on S04.5, S19A and S20. Schedule after live profiles without displacing required work.

As an organizer, I want reliable interest totals across devices so I can decide whether to proceed.

- **Given** concurrent pg_graphql requests, **When** a business responds twice, **Then** the database counts one response per event, schedule version and business. Reject stale or closed requests.
- **Given** RLS tests, **When** another business tries to change a response or another host requests totals, **Then** access is denied. Only the owning organizer sees aggregate demand. Keep individual responses private.
- **Given** two devices, **When** a merchant withdraws or dates change, **Then** refreshed totals reflect only current interest. Repeat S04.5 checks and verify account deletion removes responses.

### S21 — Private applications

**Must · 8 points** · Depends on S09, S20, permit retention policy

As a merchant, I want to submit documents privately so that only authorized people can review them.

- **Given** a saved application, **When** its owner and event organizer open it, **Then** both see the submitted version.
- **Given** another host or expired file link, **When** a permit is requested, **Then** access fails.
- **Given** a dropped response, **When** I retry the same submission, **Then** only one record exists.
- **Given** an expired cutoff, **When** a stale client submits, **Then** the server rejects intake.

### S22 — Live invitations

**Must · 8 points** · Depends on S10–S11, S21

As an organizer, I want to coordinate decisions across devices so that I can protect remaining openings.

- **Given** a full market, **When** I promote a waitlisted merchant, **Then** the merchant sees acceptance without a secured place.
- **Given** one opening, **When** two devices invite different merchants simultaneously, **Then** only one invitation succeeds.
- **Given** an uninvited applicant, **When** they request payment instructions directly, **Then** the server denies access.

### S23 — Live payments

**Must · 8 points** · Depends on S12, S22

As an organizer, I want to reconcile verified transfers reliably so that the roster and ledger agree.

- **Given** a valid downpayment, **When** two devices retry verification, **Then** one payment and one secured place commit together.
- **Given** a cancelled invitation, **When** a transfer is reported, **Then** manual review replaces automatic confirmation.
- **Given** a merchant session, **When** it tries to verify a payment, **Then** the database refuses.
- **Given** a correction, **When** both parties reload, **Then** balances match the corrected ledger.
- **Given** an invited merchant, **When** they view rental payment details, **Then** the actual stall fee, direct payment instructions and organizer-verified status are accurately described.

### S24 — Live stalls

**Must · 8 points** · Depends on S13, S23

As a merchant, I want to see current availability and assignment so that I can rely on my setup instructions.

- **Given** two simultaneous assignments to A1, **When** the writes finish, **Then** one occupant succeeds.
- **Given** a connected second device, **When** a section is secured, **Then** remaining capacity updates once.
- **Given** a network drop, **When** I reconnect, **Then** the refreshed assignment matches the server.

### S25 — Participant access

**Must · 8 points** · Depends on S14–S15, S22

As a participant, I want to receive and reply to event posts so that I can follow setup changes.

- **Given** a posted update, **When** an accepted merchant replies, **Then** the organizer sees one threaded reply.
- **Given** a withdrawn participant, **When** they reopen the post, **Then** the server denies reads and writes.
- **Given** two overlapping events, **When** a device subscribes to one, **Then** no private posts from the other arrive.

### S26 — Connected visits

**Should · 8 points** · Depends on S16–S18, S20

As an attendee, I want to open public portfolios and saved visits on another device so that my plans travel with me.

- **Given** a signed-in attendee, **When** they save and reopen on a second device, **Then** their own list agrees.
- **Given** a public portfolio query, **When** it requests private application fields, **Then** no private data returns.
- **Given** the shipped Sprint 1 scenarios, **When** I repeat them on iOS and Android, **Then** city, date, active events, search, pagination and error states still pass.

## App Store compliance stories

All stories below are Must priority, Backlog, unassigned. The points are initial estimates, additional to the baseline stories. Extend the prior deletion and moderation policies whenever subsequent schemas introduce new data or content. Use the mock acceptance checks in the related frontend sprint to review these interactions before connecting real services.

### S18A — Sign in with Apple (Sprint 18)

**Must · 3 points** · Depends on S18

As an iOS user, I want an equivalent private sign-in option so that I can choose how I establish my account.

- **Given** Google sign-in is available, **When** I open sign-in on iOS, **Then** Sign in with Apple is also available with equivalent access.
- **Given** Apple's private email option, **When** I sign in and relaunch, **Then** my account and roles restore securely with the selected email and no accidental duplicate account.
- **Given** a cancelled or failed sign-in, **When** I return, **Then** I can retry or browse as a guest without losing my intended action.

### S18B — Account deletion and privacy (Sprint 18)

**Must · 5 points** · Depends on S1.5B, S18A

As an account holder, I want to delete my account from Profile so that I can control my personal data.

- **Given** Profile settings, **When** I choose Delete account, **Then** I can review consequences, retention exceptions and confirm or cancel without contacting support.
- **Given** confirmed deletion, **When** the trusted deletion flow runs, **Then** it revokes sessions and applicable Apple authorization, removes associated personal data, and clears local private caches. If processing is asynchronous, explain the timeframe and confirm completion.
- **Given** a deleted account or repeat deletion request, **When** the old session or retry attempts access, **Then** private access is denied and the deletion remains consistent.
- **Given** a guest or signed-in user, **When** they open privacy or support information, **Then** accessible links explain data use and provide a working contact.

### S19A — Listing safety and moderation (Sprint 19)

**Must · 8 points** · Depends on S04, S19

As a marketplace user, I want to report abusive content and block abusive accounts so that I can safely browse markets.

- **Given** a listing containing objectionable material, **When** publication is attempted, **Then** filtering prevents publication or holds it for authorized review.
- **Given** an offensive listing, **When** I report it, **Then** the correct content enters a restricted queue and I receive confirmation without publicly exposing my identity.
- **Given** an abusive account, **When** I block it, **Then** the block persists and prevents unwanted interactions in the applicable surfaces.
- **Given** a report in the queue, **When** an authorized reviewer investigates, **Then** they can remove content or suspend accounts, document the decision and respond within the documented moderation response target. Removed content disappears from public discovery.
- **Given** an ordinary account or guest, **When** they attempt to access confidential reports or moderation controls, **Then** access is denied and published support contact information remains accessible.

### S21A — Permit privacy and retention (Sprint 21)

**Must · 3 points** · Depends on S21, S18B

As a merchant, I want to understand and control how my documents are handled so that I can apply safely.

- **Given** a permit upload, **When** I review the collection notice, **Then** it explains purpose, recipients, retention and how to request deletion; optional data and unrelated permissions remain optional.
- **Given** a private file or expired access link, **When** an unrelated account attempts access, **Then** the server denies the request.
- **Given** a deletion or retention deadline, **When** cleanup runs, **Then** expired data and files are removed under the documented retention policy, with only legally required data retained and protected.

### S25A — Thread reporting and blocking (Sprint 25)

**Must · 5 points** · Depends on S15, S19A, S25

As an event participant, I want to control abusive interactions in event threads.

- **Given** an offensive announcement or reply, **When** a user submits it, **Then** the content filter rejects it or holds it from publication.
- **Given** an abusive post or reply, **When** a participant reports it, **Then** a private moderation case references the correct event and content.
- **Given** a blocked or suspended account, **When** it attempts an abusive interaction or retries from another device, **Then** the applicable server-side restriction holds.
- **Given** a removed reply or withdrawn participant, **When** clients refresh or reconnect, **Then** removed or unauthorized content is unavailable and other events remain isolated.

### S26A — Public portfolio safety and deletion regression (Sprint 26)

**Must · 3 points** · Depends on S16, S19A, S21A, S25A, S26

As an attendee or account holder, I want safe public portfolios and a complete account deletion process.

- **Given** a portfolio image, text or link, **When** it is published or reported, **Then** the shared filtering, reporting, blocking and moderation controls apply.
- **Given** deletion for an attendee, merchant or organizer, **When** processing completes, **Then** associated profiles, saves, user-generated content, files and other personal data are removed, subject to documented lawful retention, and private access fails.
- **Given** a blocked user or removed portfolio, **When** a second device refreshes the listing, **Then** it respects the moderation and block state.

## Trial and store readiness

After S26 and the compliance stories, budget separate weeks for the following Must-priority milestones. Estimates and ownership are assigned before Ready using pilot and build evidence. Preserve the 17-hour delivery allowance and three-hour buffer.

### R01 — Pilot and stabilization

- **Given** one verified organizer running two overlapping real markets, **When** the pilot finishes, **Then** record the PRD measures and resolve release-blocking defects, including any duplicate booking or cross-event disclosure.
- **Given** production-like TestFlight and Google Play internal builds, **When** the complete role journeys and denied permissions are exercised on supported devices, **Then** guest discovery, authentication, deletion, safe content interactions, payments, accessibility and Sprint 1 regressions pass.

### R02 — App Store readiness

- **Given** the final signed iOS build, **When** it is checked against Apple's current submission requirements, **Then** the SDK, signing, privacy manifests and required reason APIs satisfy the applicable requirements.
- **Given** release metadata, **When** reviewed against the actual build and third-party data practices, **Then** app privacy disclosures, public privacy policy, support URL, age rating, screenshots and app information are complete and accurate.
- **Given** the reviewer accounts and production backend, **When** a reviewer follows the supplied notes, **Then** guest, attendee, merchant and verified organizer flows are accessible, with real-world rental payment and moderation behavior explained.
- **Given** the release candidate, **When** the device, security and App Review checklist is reviewed, **Then** all blocking items are resolved and evidence is available for owner approval.

### R03 — App Store submission and review

- **Given** owner approval and the validated candidate, **When** submission is authorized, **Then** submit the correct build and metadata to App Review and preserve reviewer access.
- **Given** reviewer feedback, **When** remediation is needed, **Then** track the issue, verify the fix and obtain any required owner approval for resubmission. Mark the release complete only after Apple approves it and the owner authorizes publication.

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

## Sprint 1 archive

Sprint 1 shipped. The original review labels, capacity notes and estimates below describe the earlier planning period. Use the planning rules above for subsequent sprints.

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
