---
name: pick-gap
description: Choose the next task in fader-ui from docs/gaps.md, check it is ready and free, and set up its worktree and branch. Use when asked "what's next", "pick a gap", or to start work without a named task.
---

# Pick the next gap

1. Run `git fetch origin`, then read `docs/gaps.md` (Foundations, then Components) and `docs/parity.md` from `origin/main` (`git show origin/main:docs/gaps.md`), not from a possibly stale checkout.
2. List open PRs and remote branches: `gh pr list --state open --json number,title,headRefName` and `git branch -r`. An entry is **taken** if a PR or branch names its id (`feat/<id>`, `spec/<id>`).
3. Take the highest-ranked entry that is **ready** (everything in *Needs* is merged on `main`) and not taken. Rule 6: if the item needs a spec and `docs/specs/<id>.md` is missing, the task is the spec (`observe` skill), not the code.
4. Search for prior work: `git log --oneline origin/main -- src/components/<Component> docs/specs/<id>.md`. If it is already done, say so and stop.
5. Create the worktree from the `origin/main` you just checked:
   ```sh
   git worktree add ../fader-ui-<id> -b feat/<id> origin/main   # spec/<id> for a spec task
   cd ../fader-ui-<id> && bun install
   ```
6. Report to the operator: the entry, why it is next, what it needs, and the next skill (`observe` for a spec, `implement-gap` for code). Do not start a second entry in the same session.
