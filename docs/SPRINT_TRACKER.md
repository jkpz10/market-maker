# Sprint Tracker

Use one row per feature slice. Keep feature work on its own `feature/<kebab-case>` branch and `.worktrees/<kebab-case>` worktree. Do not start a feature until its story and acceptance criteria are Ready.

| Sprint | Feature | Branch | Worktree Path | Status | Acceptance Criteria |
|---|---|---|---|---|---|
| Sprint 0 / Foundation | NativeWind and feature based Expo architecture | `feature/foundation-nativewind-architecture` | `.worktrees/foundation-nativewind-architecture` | PR Open (develop) | NativeWind 4 stable with Tailwind 3; typed Lucide icons replace text glyphs; Discover search, categories, favorites and event cards render via extracted NativeWind feature modules; Expo Router root uses `src/app/`; TypeScript, lint, Expo dependency and Prettier checks pass. |
| Sprint 0 / Foundation | Standard GitHub PR template | `feature/github-pr-template` | `.worktrees/github-pr-template` | PR Open (develop) | GitHub loads `.github/pull_request_template.md` for feature → develop and develop → main PRs; template provides summary, change type, Given/When/Then acceptance criteria, verification, manual Expo QA, and optional screenshots. |
| Sprint 1 | TBD | `feature/<kebab-case-feature>` | `.worktrees/<kebab-case-feature>` | Backlog | TBD during Sprint 1 planning |

## Statuses

`Backlog` → `Ready` → `In Progress` → `In Review` → `PR Open (develop)` → `PR Open (main)` → `Done`; use `Blocked` whenever an active item cannot proceed and record the blocker in the feature notes or linked story.
