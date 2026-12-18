---
name: review-pr
description: Review a fader-ui pull request in a fresh session without the author's context, against its spec, AGENTS.md and the standards. Use when asked to review a PR or before the operator merges a component PR.
---

# Review a PR

Work from the PR alone; do not trust its description, verify it. Read-only: do not push to the branch.

1. Load: `gh pr view <n> --json title,body,files,headRefName` and `gh pr diff <n>`. Read `AGENTS.md`, the gap row and `docs/specs/<id>.md` if any.
2. Check, and cite file:line for every finding:
   - **Scope**: one gap; nothing unrelated; moves separate from behaviour changes; no `.github/` or rules edits in a feature PR.
   - **Spec**: every state, interaction and keyboard behaviour in the spec is implemented; nothing is presented as done that is partial.
   - **Base UI**: the right part, not re-implemented; props forwarded; our API per `components.md`.
   - **Styling**: tokens only; layers; data-attribute variants; reduced motion; both themes.
   - **Accessibility**: names, roles, keyboard, focus ring, contrast notes for gradients, state not by colour alone.
   - **Tests**: each test has an invariant and would fail on a plausible break; no weakened or skipped tests; changed baselines are explained.
   - **Honesty**: the verification section matches what CI shows (`gh pr checks <n>`).
   - **Clean room**: no copied CSS, SVG, wording or brand names.
3. Optionally check out the branch in a separate worktree and run `bun run check` / `bun run test:visual` to confirm.
4. Report findings ranked: blocking defects, then should-fix, then nits. Post with `gh pr review <n> --comment --body-file <file>` only if the operator asked; never approve or merge.
