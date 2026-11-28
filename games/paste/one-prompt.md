Set up [PROJECT] with this kit and run it. It is [AN APP OR A GAME]. What it is for: [WHAT IT IS FOR]

For an app, use the `apps/` folder of the template repo; for a game, use the `games/` folder.

Do these in order, without waiting for more prompting:

1. **Ask me, once, for everything only I can give.** Before anything else, list every account, access, key, payment and permission the whole project will need through launch (the repo, GitHub access, hosting, domains, outside services and their keys, money, merge permissions), and ask for all of them at once as one batch of decision cards, each with a recommendation, and give every step only I can run as one batch of CLI commands in the same message. After that, never stop to ask me for access: a missing one is a setup failure, reported once.
2. **Make or attach the repo** my answers name.
3. **Fetch the kit** from its template repo, https://github.com/mcthaydt/claude-md-kit, at the tag `v2`. The kit is one base plus an add-on for apps or for games. The folder named above holds the two already put together: this project's files at their repo paths, the hook files included, with the blocks you paste rather than save in its `paste/` folder. If the fetch fails, stop and tell me; never write the files from memory. To move a project to a newer tag later, fetch again at the tag this page names.
4. **Write every kit file** outside `paste/` into the repo at its path, with each blank in square brackets filled from my answers and the Default stack (`paste/default-stack.md`). If the repo already has a `this-repo` skill or a `docs/superpowers/archive/*/carry-forward.md`, read them first and carry their standing permissions into `docs/superpowers/history.md`, their open flakes into `docs/superpowers/flaky/` and their queue into `docs/superpowers/queue.md`.
5. **Run the setup check** in `release`, and set up what it reports missing.
6. **Set up CI and the hooks.** If the repo already has a workflow, add the kit's jobs into it rather than replacing it, and take any test retry out of it. Then reinstall the hook launcher, replacing any older one: run `node .claude/hooks/rules.mjs --install-user` on this computer, and on a cloud environment put what `node .claude/hooks/rules.mjs --print-setup` prints in its setup script. `node .claude/hooks/rules.mjs --check` reports no blank left.
7. **Create the scheduled tasks:** the 30-minute pulse and the 7 PM recap (Settings in CLAUDE.md), and list each with its next run.
8. **Set the project instructions** to the kit's `paste/project-instructions.md`; where you cannot set them yourself, give me the text to paste once.
9. **Start the first item** in `docs/superpowers/queue.md` and keep going from the queue by CLAUDE.md. Ask me only for the choices that are mine, each as a decision card with a recommendation.
