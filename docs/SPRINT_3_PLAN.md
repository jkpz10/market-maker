# Sprint 3 — Draft a market

## Goal

An organizer can create, edit, save and duplicate private mock event drafts. Each event has its own date range and application lifecycle, supporting independent weekend markets.

## Story and capacity

| Story | Points | Owner | Branch |
| --- | --- | --- | --- |
| S03 — Draft a market | 5 | Dedicated Expo Native UI implementation agent | `feature/event-drafts` |

| Activity | Hours |
| --- | ---: |
| Implementation and integration | 12 |
| Code review and non-device verification | 5 |
| Buffer | 3 |
| Total | 20 |

## Acceptance criteria

- Eligible organizers can create and reopen their own draft from the organizer workspace, including organizers awaiting verification.
- Capture event details, venue, schedule and timezone, application deadline, category, fees and downpayment, rules and setup instructions, plus an optional positive integer merchant interest target.
- Validate required fields, chronological date ranges, application deadlines and applicable financial constraints before saving.
- Duplicate reusable event settings into an independent draft with a new ID and editable schedule and deadline. Participant, interest, application, payment, assignment and message activity starts empty.
- Drafts remain private and are visible only in the owning organizer workspace. Publishing and merchant interest collection remain Sprint 4 and Sprint 4.5 respectively.

## Implementation and verification

1. Extend existing mock organizer data and persistence using the current project conventions.
2. Integrate draft creation, editing and duplication with the organizer dashboard and native navigation using the Expo Native UI skill.
3. Review ownership, form validation, date handling, independent event IDs and empty activity queues.
4. Run applicable non-device quality checks and document results. Simulator and device testing is deferred at the owner's request.
5. Open the feature pull request against develop for owner review. Release follows the documented two-stage Git Flow.
