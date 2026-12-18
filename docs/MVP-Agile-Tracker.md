# PopUp MVP Agile Tracker

**Sprint:** Unplanned  
**Sprint Goal:** Pending Sprint 1 refinement  
**Capacity / velocity:** Not set  
**15% buffer:** Reserve after capacity is agreed  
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
|  |  |  |  | Backlog |  |  |

## Candidate MVP backlog

These are candidates from the product brief, not Sprint 1 commitments. Refine acceptance criteria, estimates, dependencies, and task breakdown before moving a story to `Ready`.

| Epic/Feature | Story | MoSCoW | Points | Status | Owner | Blockers |
|---|---|---:|---:|---|---|---|
| Account and profile | As a merchant or organizer, I want to sign in and set up my role profile so that I can use the app as the right participant. | Must | TBD | Backlog | TBD | Supabase project, OAuth/deep-link choice, RLS policy decisions |
| Event discovery | As a merchant, I want to browse published upcoming events so that I can find a popup to join. | Must | TBD | Backlog | TBD | Event schema and public-read policy |
| Applications | As a merchant, I want to apply to an event and see my application status so that I know my next step. | Must | TBD | Backlog | TBD | Merchant profile and event discovery |
| Organizer review | As an organizer, I want to review applications and set a decision so that I can manage event capacity. | Must | TBD | Backlog | TBD | Organizer ownership and private application data rules |
| Stall assignment | As an accepted merchant, I want to see my named stall assignment so that I know where to set up. | Must | TBD | Backlog | TBD | Application decision and stall model |
| Payment ledger | As a merchant, I want to see payment entries and my remaining balance so that I know what I still owe. | Must | TBD | Backlog | TBD | Amount-due rule and ledger/adjustment model |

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
