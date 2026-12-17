# Independent review

Read the requested outcome and inspect the current diff independently of the implementation summary.

## Evidence

- Checks show which commands passed for this revision.
- Review judges whether the change solves the problem and what could break.
- Trace the affected paths and reproduce the behavior on the current preview.
- State what you could not verify and why.

## Decisions

- Block incorrect behavior, security or privacy failures, data loss, broken accessibility and missing coverage for material risks.
- Record optional polish and unrelated cleanup as follow-ups.
- Report each finding in this format.

`file:line | blocking or follow-up | evidence | expected behavior | fix`

## Experience

- Apply the “drunk grandma” test. Can a first-time user tell what happens next from the plain words on screen?
- Compare the preview with approved mockups on real devices and record screen sizes and screenshots.

- Navigate with the keyboard alone and check visible focus through dialogs and validation failures.
- Test authentication and permission boundaries across users and roles.
- Exercise create, read, update and delete flows, including empty, loading and error states.
- Inspect preview responses and logs for secrets and real user data. Neither may appear.

## Re-check

Have an independent reviewer reproduce each blocker on the original revision and repeat the same steps on the fix. Check for regressions and identify the reviewed commit before clearing it.
