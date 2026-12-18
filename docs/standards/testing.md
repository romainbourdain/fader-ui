# Testing

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as in RFC 2119 and RFC 8174. `AGENTS.md` rules 19 to 22 carry the short form.

fader-ui has three kinds of checks. Use the cheapest one that guards the behaviour.

| Kind | Tool | Guards |
|---|---|---|
| Behaviour | Vitest + Testing Library (`<Component>.test.tsx`) | What our code decides: state mapping, props reaching Base UI, accessible names, computed values (a knob's angle from a value) |
| Visual + accessibility | Playwright screenshots + axe, every story, light and dark (`tests/visual/`) | How it looks in each state, contrast, ARIA validity |
| Static | `bun run check` (types, ESLint, stylelint, tokens, parity) | Token use, forbidden imports, generated files, the parity contract |

## The keep rule

A behaviour test SHOULD exist only if you can write three lines, the first as a comment above the test:

1. **Invariant:** what it guards, in one line.
2. **Breaking change:** a plausible change that breaks it (a dropped prop, a swapped Base UI part, an off-by-one in a value mapping). Deleting the function does not count.
3. **Only this test:** no other test or story snapshot would catch that change.

If you cannot write all three, do not write the test. Coverage is not a target.

## Do not test

- Base UI's own behaviour (focus trapping, keyboard handling of a Select, ARIA it sets): it is tested upstream.
- Constants, token values, class names, or code a reviewer can verify by reading (a few lines, at most one branch).
- Exact pixel values or timings: assert relations ("lower than", "changed", "inside") instead.

## Bugs

A bug fix SHOULD add a test that fails without the fix. Run it once with the fix reverted and say so in the PR. If the fixed code is a few lines a reviewer can check by reading, say that instead.

## Stories are visual tests

1. Every story is screenshotted in light and dark and checked with axe (WCAG 2.2 AA tags). A component SHOULD have stories for each state that looks different: default, each variant, pressed or checked, disabled, invalid, open.
2. Stories MUST be deterministic: no current time, randomness or network. Use fixed values; a clock story passes a fixed `Date`.
3. A story that cannot be screenshotted (it animates forever, for example) MAY carry the `skip-visual` tag, with a comment saying why. The tag skips only the screenshot; the story is still checked with axe in both themes. Prefer fixing it.
4. Baselines only change through `bun run test:visual:update`, which runs in the pinned Playwright container. Look at every changed PNG; the PR says which baselines changed and why.

## Never

- MUST NOT delete, weaken, skip (`it.skip`, `test.fixme`) or loosen a test or threshold to make a check pass.
- MUST NOT commit a baseline you have not looked at.
- Removing tests happens only in its own PR, listing every removed test and the keep-rule line it fails.
