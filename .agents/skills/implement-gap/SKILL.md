---
name: implement-gap
description: Implementer role in fader-ui. Build one component from docs/gaps.md on Base UI with CSS Modules and tokens, with stories, tests, visual baselines and parity updates. Use after pick-gap, in the gap's own worktree.
---

# Implement a gap

You are the **Implementer**. You MUST NOT open the reference product's website, styles or assets; work from `docs/specs/<id>.md` (when the item has one), the operator's screenshots, Base UI's docs and our standards. Read `AGENTS.md`, then `docs/standards/components.md`, `styling.md`, `testing.md` and `accessibility.md`.

1. **Plan** (rule 7): write the API, the Base UI part (`@base-ui/react/<base>` from `parity/catalog.ts`), states, variants and what is out of scope into the draft PR or `plan/<id>.md`. Check Base UI's current API in its docs before using it.
2. **Tokens**: add any new design values to `src/tokens/tokens.ts` (both themes), run `bun run tokens`.
3. **Component**: `src/components/<Component>/<Component>.tsx`, `.module.css` (layers `fader.components` / `fader.states`, tokens only), `index.ts`; export from `src/index.ts`.
4. **Stories**: one per visibly different state and variant; deterministic.
5. **Tests**: only behaviour our code decides, each with its invariant comment (keep rule). Run each new test once against a plausible breaking change to see it fail.
6. **Visual**: `bun run test:visual:update`, then open every new or changed PNG in `tests/visual/__screenshots__/` and check both themes look right. Fix and repeat; never commit a baseline you have not looked at.
7. **Parity and docs**: `bun run parity`, delete the gap's row from `docs/gaps.md`, add `changes/unreleased/<id>.md`. Write or update the component's docs page (rule 29): its entry in `site/src/content/components.tsx` (a hero example, a `usage` example, the other examples, accessibility notes) and one example file per example in `site/src/examples/<slug>/`, named after the page's slug. Look at it with `bun run docs:dev`.
8. **Check**: `bun run check` and `bun run test:visual` must pass. Two failed fixes for the same check: stop, leave a draft, explain (rule 26).
9. Commit (`feat(<id>): ...`) and hand over to `open-pr`.
