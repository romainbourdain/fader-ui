# Pull requests

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as in RFC 2119 and RFC 8174. `AGENTS.md` rules 23 to 27 carry the short form.

## Shape

1. One gap, one bug, one spec or one rules change per PR. Do not fix unrelated things on the way: add them to `docs/gaps.md` or open an issue.
2. Moving or renaming code and changing behaviour go in separate PRs, so a move reviews as a move.
3. Changes to `.github/`, `AGENTS.md`, `docs/standards/` or `docs/rfcs/` go in their own PR (`rules:` or `chore(ci):`).
4. Title and commits follow recent `main` history: `feat(<id>): ...`, `fix(<id>): ...`, `spec(<id>): ...`, `docs: ...`, `chore: ...`, `rules: ...`.

## Description

Use `.github/pull_request_template.md`. In order:

1. **What the user gains**, in one line ("Keycap: a latching key with a status light").
2. `Closes #N` or the gap id (`Gap: keycap`), and what is left if the gap is only partly closed.
3. **Before:** what was missing or wrong.
4. **Approach:** the Base UI part used, the API, and why the change is this wide and no wider. Any departure from a SHOULD, with the reason.
5. **Tests:** each new test's name and the invariant it guards; which visual baselines changed and why.
6. **Verification:** what ran and where (local `bun run check`, `bun run test:visual`, CI), and what did not run. A check that did not run MUST NOT be reported as passed.
7. **Screenshots:** for visual changes, the changed baselines or Storybook captures in both themes, in the description (not committed elsewhere).

## Before opening

Review your own diff against the gap or spec:

- every identifier and import exists as used;
- a required test fails with the change reverted (run it once that way);
- nothing outside the task changed;
- `docs/parity.md` and `docs/gaps.md` are updated when a component reaches done;
- when the PR changes a component, its docs page under `site/` still matches it (`AGENTS.md` rule 14);
- the description is true.

Open as draft only while the work is unfinished; mark it ready when it is done and checks pass.

## Review

1. Review is a `review-pr` pass by a reviewer with a fresh context. The author launches it as a sub-agent once the PR is ready for review (`open-pr` skill, step 6), briefs it with the PR and nothing of its own reasoning, and the reviewer posts its findings as a comment review. CodeRabbit is suspended on this repository since 2026-12-18 (its free plan skips repositories under 10 stars and caps reviews); `.coderabbit.yaml` stays so it can be turned back on. Every review comment is a claim to check against the code and these rules (`AGENTS.md` rule 2): fix real defects in your change, otherwise reply why not.
2. The author then fixes real defects in new commits and replies on the PR to each finding it declines, with the reason. Findings that need the operator's judgement are reported to the operator. The operator MAY ask for another `review-pr` pass in a separate session before merging.
3. The operator merges. Agents MUST NOT merge or approve.

## After opening

- Red check on a test your PR does not touch: check the same job on `main`. If it fails there too, link the `main` run and change nothing unrelated.
- Do not merge `main` into your branch only because of a conflict; update when the operator asks or before merge. On a conflict in a generated file (`tokens.css`, `parity.md`, baselines), regenerate it instead of resolving by hand.
