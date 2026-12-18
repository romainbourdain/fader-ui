# RFC-0000: How rules and decisions change

> Status: accepted · 2026-12-18

## Summary

`AGENTS.md`, `docs/standards/` and accepted RFCs are the rules. They change only through a **rules PR**, never inside a feature PR, so every agent works under rules the operator has read and agreed to.

## Process

1. Anyone (the operator or an agent asked to) opens a PR titled `rules: <change>` on a `rules/<topic>` branch. A new decision with alternatives worth recording gets a file `docs/rfcs/NNNN-<title>.md` (next free number) using the template below; a small wording change edits the rule directly.
2. The PR says what changes, why (the failure or friction it fixes, with links), and which mechanical check could enforce it instead (AGENTS.md rule 28).
3. The operator merges it. Agents MUST NOT merge rules PRs.
4. A rule that an agent breaks twice becomes a check (lint rule, script, test) where possible; the rule text then points to the check.

## Template

```markdown
# RFC-NNNN: <title>

> Status: proposed | accepted | superseded by RFC-XXXX · <date>

## Summary
## Motivation
## Proposal
## Alternatives
## Consequences
```
