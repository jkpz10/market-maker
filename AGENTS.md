# Repository contribution rules

All feature work must follow the Git Flow and two-stage GitHub pull request process in [`docs/GIT_FLOW.md`](docs/GIT_FLOW.md).

- Never locally merge a feature branch into `develop` or `develop` into `main`.
- Never run `gh pr merge` or merge a pull request through another tool. The repository owner reviews and merges both stages on GitHub.
- Keep each feature on its own `feature/<kebab-case-name>` branch and worktree.
- Push completed feature branches and open pull requests targeting `develop`; update `docs/SPRINT_TRACKER.md` to `PR Open (develop)`.
- Wait for the repository owner to confirm each GitHub merge before starting the next stage.

## Codex agents

- The project uses `.codex/config.toml` and `.codex/agents/` for project-scoped Codex configuration.
- Use `mvp-agile-pm-agent` to refine MVP stories, plan sprints, track blockers, and prepare reviews when requested. Its instructions are in `.codex/agents/mvp-agile-pm-agent.toml`.
- Follow the two-stage GitHub workflow above and the mobile engineering instructions in `market-maker/AGENTS.md` when working on the app.
