# claude-md-kit

The files behind three kit pages: CLAUDE.md - Base, and its two add-on pages, CLAUDE.md - Apps and CLAUDE.md - Games.

The One prompt is on the base page. Paste it into a new Claude Code project with the blank filled in for an app or a game, and it fetches that kit from this repo at a pinned tag or commit, the base and its add-on already put together, and sets everything up. You don't copy anything from here by hand.

- `core/`: the text both kits share.
- `apps/` and `games/`: each kit's files at the paths they go to in a project, with the blocks you paste in `paste/`.
- `hooks/`: the rule hooks both kits use, with their tests: `bun test ./hooks/`.
- `tests/`: the kit's own checks: `bun test ./tests/`. Each rules file stays within nine tenths of its row limit, so a project has room for its own lines, and the hook files in `hooks/` are the ones both kits ship.
- `versions.json`: the version of Base, Apps and Games. Each kit's `.claude/kit-version.json` records the versions a project carries, so a project is behind when a number here is higher.
