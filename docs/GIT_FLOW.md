# Git Flow and Two-Stage GitHub Pull Requests

This workflow applies to every feature in this repository. The repository owner performs both merges directly on GitHub after review. Agents may push branches and open or update pull requests, but must never merge a pull request or locally promote feature code into `develop` or `main`.

## Branches and worktrees

- `main` contains released code.
- `develop` is the integration branch for accepted features.
- Start every feature from the latest `origin/develop` on a dedicated `feature/<kebab-case-name>` branch and worktree under `.worktrees/<kebab-case-name>`.
- Keep `main` and `develop` free of direct feature commits.

## Stage 1: feature branch to `develop`

Before opening a pull request, complete the feature acceptance criteria and run the applicable verification gate:

```bash
npx expo install --check
npx tsc --noEmit
npx expo lint
```

Run the project’s tests when a test suite is configured. If no tests are configured, report that in the pull request rather than implying tests passed. Include simulator or device QA steps in every feature pull request.

Push the branch and open a pull request with base `develop`:

```bash
git push -u origin feature/<kebab-case-name>
gh pr create --base develop --head feature/<kebab-case-name>
```

Use the title format `feat(<scope>): <concise feature title>`. Include a summary, Given/When/Then acceptance criteria with checkboxes reflecting verified results, command outputs, test results or the absence of configured tests, and manual Expo QA steps.

After the pull request is open, update its row in `docs/SPRINT_TRACKER.md` to `PR Open (develop)` and provide the repository owner the clickable PR URL. Stop and wait for the owner to review and merge on GitHub. Do not merge locally or with `gh pr merge`.

## Stage 2: `develop` to `main`

Begin only after the owner confirms the feature pull request was merged on GitHub.

1. Synchronize `develop` from GitHub and clean up the completed feature worktree and local branch:

   ```bash
   git checkout develop
   git pull --ff-only origin develop
   git worktree remove .worktrees/<kebab-case-name>
   git worktree prune
   git branch -d feature/<kebab-case-name>
   ```

2. Check for an open `develop` to `main` pull request:

   ```bash
   gh pr list --base main --head develop --state open
   ```

   If none exists, open one with `gh pr create --base main --head develop`. If one exists, update it with `gh pr edit`. Include a release summary of all features since the last release, acceptance checklists, verification outputs, and QA steps. Set the tracker to `PR Open (main)` and provide the clickable release PR URL.

3. Stop and wait for the owner to review and merge the release pull request on GitHub. Never merge `develop` into `main` locally or run `gh pr merge`.

4. After the owner confirms the release merge, synchronize the local branches. The `--ff-only` operation below is maintenance after GitHub has completed the release; it must not create a local merge commit:

   ```bash
   git checkout main
   git pull --ff-only origin main
   git checkout develop
   git merge --ff-only main
   git push origin develop
   ```

   If a fast-forward is not possible, stop and report the divergence for the owner to resolve. Mark the feature `Done` in `docs/SPRINT_TRACKER.md` only after the release has landed on `main` and local synchronization is complete.

## Pull request checklist

Use this structure for feature pull requests:

```markdown
## Summary

- What changed and why

## Acceptance criteria

- [x] Given ..., when ..., then ... (check only verified criteria)

## Verification

- `command` — result
- Tests: result, or no test suite configured

## Manual Expo QA

1. Start the app with `npx expo start`.
2. Open it in an iOS simulator, Android emulator, or Expo Go.
3. Exercise the changed flow and check loading, empty, error, and interaction states as applicable.
```
