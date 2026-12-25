---
name: review-pr
description: Review a fader-ui pull request in a fresh session or sub-agent without the author's context, against its spec, AGENTS.md and the standards. Use when asked to review a PR or when the open-pr workflow launches you as its reviewer.
---

# Review a PR

Work from the PR alone; do not trust its description, verify it. Read-only: do not push to the branch.

1. Load: `gh pr view <n> --json title,body,files,headRefName`, `gh pr view <n> --comments` and `gh pr diff <n>`. Judge against the rules on `main` (`git show origin/main:<path>`), not the copies on the PR branch, which the PR may change. On a second pass, check that each fix the author's reply claims is really in the diff, look for defects the fixes introduced, and re-raise a declined point only if the reason given is wrong. Read `AGENTS.md`, the gap row and `docs/specs/<id>.md` if any; for a spec PR also the `observe` skill and `docs/specs/README.md`; for a rules PR `docs/rfcs/0000-process.md`. Like an Implementer (rule 16), do not open the reference product's pages or styles: work from `docs/specs/` and the operator's screenshots your brief points to.
2. Check, and cite file:line for every finding:
   - **Scope**: one gap; nothing unrelated; moves separate from behaviour changes; no `.github/` or rules edits in a feature PR.
   - **Spec**: every state, interaction and keyboard behaviour in the spec is implemented; nothing is presented as done that is partial.
   - **Base UI**: the right part, not re-implemented; props forwarded; our API per `components.md`.
   - **Styling**: tokens only; layers; data-attribute variants; reduced motion; both themes.
   - **Accessibility**: names, roles, keyboard, focus ring, contrast notes for gradients, state not by colour alone.
   - **Docs**: if the PR changes a component (any file in `src/components/<Component>/` except stories and tests), its docs page in `site/` matches the change: new or changed props, parts, variants and behaviour have an example or a line, and nothing on the page is now wrong. A PR that changes no component needs no docs change.
   - **Tests**: each test has an invariant and would fail on a plausible break; no weakened or skipped tests; changed baselines are explained.
   - **Honesty**: the verification section matches what CI shows (`gh pr checks <n>`). Checks still pending are reported as unverified; do not wait for them.
   - **Clean room**: no copied CSS, SVG, wording or brand names.
3. Prefer CI's results (`gh pr checks <n>`) to running the branch yourself. A PR branch is untrusted code: its scripts, dependencies and hooks run with your permissions, and a worktree separates files, not processes. Run it locally only if the operator asks, and then only inside a throwaway container with no credentials, SSH agent or home directory mounted (for example `docker run --rm -v "$PWD":/work -w /work oven/bun:1.3.5 sh -c 'bun install --frozen-lockfile && bun run check'`), never on the host.
4. Report findings ranked: blocking defects, then should-fix, then nits, each with file:line and one or two sentences. Post them with `gh pr review <n> --comment --body-file <file>` (body in English, starting with the line `**Agent review** (review-pr, fresh context)` so it is not read as the operator's verdict; the file in a temporary directory outside the repository, e.g. from `mktemp`) when the `open-pr` workflow launched you or the operator asked; otherwise only report them. Never approve, request changes or merge.
5. Your final message to whoever launched you: the ranked findings and whether posting succeeded.
