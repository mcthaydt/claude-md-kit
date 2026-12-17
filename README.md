# Workflow kit

Choose `apps/` or `games/`. Each directory combines the shared Base instructions with its project-specific rules.

Prerequisites: global pstack (install via `npx open-pstack` from https://github.com/michael-denyer/pstack-claude — supplies `poteto-mode`, `Never Block on the Human`, `principle-encode-lessons-in-structure` and `reflect`) and `# Model preferences` in your global agent instructions. No other plugins or skills are required.

For automatic setup, fill in the three blanks in `paste/one-prompt.md` and send it to your coding agent. It fetches the template at tag `v22`, which must be published before automatic setup can run.

For manual setup, review `paste/default-stack.md`, then copy the five Markdown files and `.agents/kit-version.json` into the project at their existing paths. Fill in the project details, commands and public identity in `AGENTS.md`. Verify global pstack and model preferences. Follow the setup prompt for CI, branch protection and preview access.

- `AGENTS.md` defines how agents work. `CLAUDE.md` points Claude Code to it.
- `REVIEW.md` describes how to report and re-check findings.
- `docs/superpowers/queue.md` tracks upcoming work and `docs/superpowers/owner-rules.md` records decisions.
- `core/` holds shared source text with insertion markers. Use the assembled directories for projects.
- Compare the two numbers in each project's version file with `versions.json` to check for updates.

Run `bun test ./tests/` from this repository's root to check both templates.
