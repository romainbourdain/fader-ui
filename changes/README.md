# Change fragments

A PR with a user-visible change adds one file here, `changes/unreleased/<branch-or-gap-id>.md`, instead of editing a shared changelog, so parallel PRs never conflict (AGENTS.md rule 14).

```markdown
---
type: added | changed | fixed | removed
component: keycap
---

Keycap: a latching mechanical key with a status light, in four tones.
```

When releases exist (gap F3), the release step folds the fragments into the changelog and empties `unreleased/`.
