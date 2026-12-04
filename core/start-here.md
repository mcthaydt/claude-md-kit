Complete repository workflow: one loop per pull request, test first, one review, a quiet coordinator and an evening recap. This is the base: the One prompt and every rule shared by apps and games.

The quick way: copy the One prompt block below, fill in its three blanks, and paste it as the first message in a new Claude project. It asks for everything only you can give (accounts, access, money) at the start, as one batch of decision cards, then sets the whole project up and starts work with no more prompting.

The rules are one shared core, this page, plus an add-on for apps or for games. The add-ons hold only what is different, each on its own page, CLAUDE.md - Apps and CLAUDE.md - Games, linked under Related prompts at the end of this page. The One prompt fetches every file, the base and the right add-on already put together and the hook files included, from the kit's template repo, github.com/mcthaydt/claude-md-kit, at the commit it names. Use one kit per repo, not both.

By hand instead:

1. Fill in the project, stack, commands, author, owner and risk-path placeholders in the `CLAUDE.md` block, and the other blanks in square brackets.
2. Save each repo block below to the repository path shown above it (Project instructions and the Start prompt are not saved in the repo).
3. Where a block has a line in round brackets that names an add-on, put that add-on from the Apps or Games page in place of the line. A line that says to delete it for your kind of project, delete. Then follow the line above each block the Apps or Games page adds of its own.
4. Copy the hook files from the template repo's `apps/` or `games/` folder, where they sit at their `.claude/` paths. Sessions that start one folder above the repo do not load the repo's rule hooks on their own. Once the hook files are saved, run `node .claude/hooks/rules.mjs --install-user` once from the repo on each computer you use. For a cloud environment, run `node .claude/hooks/rules.mjs --print-setup` and paste what it prints into the environment's setup script once.
5. Make the Superpowers plugin available. The first session verifies its version, runtime capabilities and CI setup through the `release` setup check before implementation.
6. Using a Claude project? Paste the Project instructions block into the project's instructions and add the other blocks as project files. The rules apply to the coordinator from the first message, before the repo exists.
7. Start the coordinator with the Start prompt block at the end: fill in its blanks and paste it as your first message. Say "hold" and name an item to pause that work.

Each block below is one fenced block under a heading, with a line that says where it goes. In a downloaded copy of this file, save the text inside each fence, without the fence lines, at the path its line names; the One prompt, Project instructions and the Start prompt are pasted, not saved. On the web page, Copy gives you one block and Copy all gives every repo block in order, with where to save each one.
