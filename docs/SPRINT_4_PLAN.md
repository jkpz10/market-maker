# Sprint 4 — Verified publishing (mock MVP)

## Goal

Let organizers preview their own event drafts, request profile verification, and publish eligible listings in the selected intake mode. Each weekend retains its own event ID and application records.

## S04 (5 points)

- Pending organizers can save and edit drafts and request review. Publication requires a verified organizer.
- The preview displays event information, rules, fees, dates and intake mode. Direct applications publish to discovery. Gathering interest marks dates and area as tentative and remains accessible in the organizer workspace.
- Mock safety review holds listings containing designated objectionable phrases. A failed publication preserves the draft and retry updates the same event ID.
- Published listings remain editable by their owner. Changes appear in public discovery for direct-application events.
- Merchant interest submission, withdrawal, demand counts and final date confirmation are scheduled for Sprint 4.5. Live verification, moderation and authorization are covered by the live backend milestones.

## Delivery and verification

Use the existing mock session and persistent organizer event repository. No database migration or new dependency is required. Allow the existing sprint buffer of three hours for follow-up fixes. Testing and simulator QA are deferred at the owner's request. The eventual QA should cover the pending and verified accounts, a blocked listing, retry after simulated failure, independent event visibility, and both intake modes.
