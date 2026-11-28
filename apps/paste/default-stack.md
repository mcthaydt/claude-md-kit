# Default stack for an app

These are the owner's defaults for a new web app. The setup check starts from them and writes the ones it uses into the setup brief. An app changes any of them with the owner's OK, recorded in the brief. The rules in CLAUDE.md and the skills still apply as written; this list only names the services they are met with.

- **Code:** Node 24, pnpm 10, TypeScript, SvelteKit with Svelte 5, Prisma on Postgres, better-auth for sign-in, bun for tests and checks (Making CI fast in `release`): `bun test` for tests (test files keep their `vitest` imports), `bun check` for the typecheck on TypeScript 7, `bun lint` for lint (it reads `.oxlintrc.json`) and `bun fmt` for formatting, in place of Vitest, `tsc`, oxlint and oxfmt. Playwright for browser tests, run in its own image pinned by digest, with `--user 1001 --ipc=host`.
- **Hosting:** one Cloudflare Worker with static assets, built by SvelteKit's Cloudflare adapter, on the Workers Paid plan ($5 a month). Cloudflare's Workers Builds deploys `main` after each merge and runs the database migrations in its deploy command. Each pull request gets its own preview link from Workers Builds' preview builds, with no migrations and no real data. Until the app has its own domain it runs on its free workers.dev address.
- **Database:** Postgres on Neon, reached through Cloudflare Hyperdrive with its query cache off.
- **Files:** Cloudflare R2, for the app's own files.
- **CI screenshots:** on a public repo, GitHub's artifact storage, which is free and has no limit there. On a private repo, Cloudflare R2 as well, in a private bucket used only for them, with an API token for that one bucket. Deleted 3 hours after upload by an hourly job, with a 1-day lifecycle rule behind that. Nothing goes to GitHub's artifact storage on a private repo.
- **Scheduled jobs:** Cron Triggers on the app's Worker. There is no server to look after.
- **Mail and texts:** Resend for email and Twilio for texts, each called with plain `fetch`, no SDK.
- **Payments:** Stripe (Billing, Tax, and Connect for payouts).
- **Secrets:** typed into the Worker's settings in Cloudflare, never into the repo.
- **Checks and tests:** on a public repo, GitHub's own runners, which are free there, with a Postgres service container for the database tests. On a private repo, where the `release` skill says.
