# claude-md-kit

The files behind two kit pages: CLAUDE.md for apps and CLAUDE.md for games.

Each page starts with one prompt. Paste it into a new Claude Code project, and it fetches the files for its kit from this repo at a tag and sets everything up. You don't copy anything from here by hand.

- `core/`: the text both kits share.
- `apps/` and `games/`: each kit's files at the paths they go to in a project, with the blocks you paste in `paste/`.
- `hooks/`: the rule hooks both kits use, with their tests: `bun test ./hooks/`.
