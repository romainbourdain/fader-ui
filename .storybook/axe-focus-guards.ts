// The one axe exception in fader-ui, shared by Storybook's a11y addon (preview.tsx) and
// `bun run test:visual` (tests/visual/stories.spec.ts) so both checks agree.
//
// Why: Base UI renders hidden focus guards (`data-base-ui-focus-guard`): `aria-hidden`, yet
// focusable, and their handlers pass focus on to the right element at once. axe's
// `aria-hidden-focus` rule reports them; that is a false positive. The operator agreed to this
// exclusion on 2026-12-24 (the documented exception to AGENTS.md rule 22).
//
// What: the rule keeps axe's own selector (`[aria-hidden="true"]` in axe-core 4.14.1) and skips
// only the guards. Every other rule still checks the guards, and every other aria-hidden element
// is still checked by this rule.
//
// Remove it when Base UI or axe fixes the false positive. Whenever axe-core changes version (the
// Storybook copy is a transitive dependency held by bun.lock; tests/visual pins its own), check
// that the rule's selector is still `[aria-hidden="true"]`.
export const focusGuardAxeRule = {
  id: 'aria-hidden-focus',
  selector: '[aria-hidden="true"]:not([data-base-ui-focus-guard])',
};
