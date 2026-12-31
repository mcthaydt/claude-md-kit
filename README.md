# Workflow kit

Choose `apps/` or `games/`. Each directory combines the shared Base instructions with its project-specific rules.

Prerequisites: global pstack (install via `npx open-pstack` from https://github.com/michael-denyer/pstack-claude — supplies `poteto-mode`, `Never Block on the Human`, `principle-encode-lessons-in-structure` and `reflect`) and `# Model preferences` in your global agent instructions. No other plugins or skills are required.

For automatic setup, fill in the three blanks in `paste/one-prompt.md` and send it to your coding agent. It fetches the template at tag `v23`, which must be published before automatic setup can run.

For manual setup, review `paste/default-stack.md`, then copy the six Markdown files and `.agents/kit-version.json` into the project at their existing paths. Fill in the project details, commands and public identity in `AGENTS.md`. Verify global pstack and model preferences. Follow the setup prompt for CI, branch protection and preview access.

- `AGENTS.md` defines how agents work. `CLAUDE.md` points Claude Code to it.
- `REVIEW.md` describes how to report and re-check findings.
- `docs/gauntlet.md` compares the first playable version and each important piece with a bar, for three rounds at most before a person sees it.
- `docs/queue.md` tracks upcoming work and `docs/owner-rules.md` records decisions.
- `core/` holds shared source text with insertion markers. Use the assembled directories for projects.
- Compare the two numbers in each project's version file with `versions.json` to check for updates.

Run `bun test ./tests/` from this repository's root to check both templates.

## Effort tiers

Match reasoning effort to task complexity to control usage across roles:

- **Implementation:** `low` for mechanical merges, tiny edits, and doc/snapshot updates; `medium` for standard units and review-fix passes; `high` only for large or high-risk core/architecture units, or after a `medium` attempt fails.
- **Code review:** `low` for clean merge-delta and tiny-PR reviews; `medium` for standard initial reviews and follow-up delta reviews; `high` only for large or high-risk initial reviews.
- **Visual design and review:** `low` for small visual delta checks; `medium` for standard UI reviews and plan audits; `high` for major multi-screen visual reviews, full baseline sign-offs, and major architectural audits.
- **Spec creation:** `medium` for incremental spec updates; `high` for major architectural specs and new multi-screen designs.
