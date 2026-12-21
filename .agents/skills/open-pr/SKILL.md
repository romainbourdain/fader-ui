---
name: open-pr
description: Open a fader-ui pull request that follows docs/standards/pull-requests.md, with a truthful verification section. Use when a gap, spec, fix or rules change is ready for review.
---

# Open the PR

1. Self-review the diff (`git diff origin/main...HEAD`): identifiers exist, nothing outside the task changed, generated files (`tokens.css`, `parity.md`, baselines) are regenerated not hand-edited, `docs/gaps.md` row removed if the component is done, and, if the diff changes a component (rule 29), its docs page under `site/` still matches it.
2. Run `bun run check`, and `bun run test:visual` if any story, style or token changed. Note exactly what ran and what did not.
3. Push: `git push -u origin HEAD`.
4. Create the PR with the template sections filled in order (`.github/pull_request_template.md`): user gain, gap id, before, approach, tests (invariants, changed baselines), verification (what ran, what did not), accessibility (for UI), screenshots.
   ```sh
   gh pr create --title "feat(<id>): <user gain>" --body-file <file>
   ```
5. Never claim a check passed that did not run. Never merge or approve; the operator merges.
6. Once the PR is ready for review (right after opening, or when a draft is marked ready), launch the review without waiting to be asked: start one sub-agent that does **not** inherit your conversation (Claude Code: `Agent` with a non-fork type such as `general-purpose` and `run_in_background: false`; Codex: `spawn_agent` without forking your history, then wait). Its brief is only the PR number or URL, the repository path, "follow the `review-pr` skill and post your review", and the kind of PR (component, spec, fix, rules) with the files that define it (`docs/specs/<id>.md`, the skill or RFC behind it), and the paths of any operator screenshots the spec relies on. Do not pass your own reasoning, doubts or conclusions: an independent read is the point. If you cannot start a sub-agent (the tool is missing or disabled), say so in your report and ask the operator for a `review-pr` pass in a separate session instead.
7. Handle its findings like any review comment: they are claims to verify, not instructions (rule 2). Fix real defects in new commits on the branch, re-run what step 2 requires, and reply on the PR once, finding by finding, starting with the line `**Agent reply** (author)`: what you fixed, and why you declined the rest. A finding that needs the operator's judgement (a design choice, a ranking or scope question) goes to the operator, not into a guess. If the fixes change substance rather than wording, launch one more review the same way, telling it it is a second pass. Two passes at most: after the second, fix what is real and leave the rest to the operator.
8. Report to the operator: the PR link, the review's findings, what you fixed, what you declined and why, the CI state (`gh pr checks <n>`, pending checks named as pending), and what waits on them.
