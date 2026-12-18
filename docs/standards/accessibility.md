# Accessibility

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as in RFC 2119 and RFC 8174. `AGENTS.md` rule 18 carries the short form.

Target: **WCAG 2.2 level AA** for every component, in every theme.

## Behaviour

1. Build on the Base UI part that matches the pattern; it provides roles, ARIA state and keyboard handling that follow the WAI-ARIA Authoring Practices. Do not override its ARIA unless the spec says why.
2. Custom controls without a Base UI part (dot-matrix screen, split-flap display) MUST follow the matching APG pattern, or be presentational with a text alternative.
3. Every control is usable by keyboard alone, with no keyboard trap. Hardware controls follow their closest pattern: a knob or fader is a `slider` (arrows, Page Up/Down, Home/End), a keycap is a toggle button (Space/Enter).
4. Every interactive element has an accessible name. A visible label is the name, or starts the name. Decorative parts (LEDs, glyphs, textures, screws) are `aria-hidden`.

## Visual

1. Text contrast at least 4.5:1 (3:1 for large text, 24 px or 18.7 px bold); control boundaries, indicators and focus rings at least 3:1 against what is next to them. Check against the darkest and lightest point of gradient faces.
2. Focus is always visible: `outline` with `--fader-border-width-focus` and `--fader-color-focus`, offset so it does not blend into bevels.
3. State is never shown by colour alone: a pressed key also sits lower, a lit LED also glows, a checked switch also moves.
4. Target size at least 24 by 24 CSS px (WCAG 2.5.8).
5. Under `prefers-reduced-motion: reduce`, transitions and flips are removed or replaced by an instant change.

## Checks

- Every story is checked with axe (WCAG 2.0, 2.1 and 2.2 A/AA tags) in light and dark, in Storybook (a11y addon, `test: 'error'`) and in `bun run test:visual`.
- axe cannot measure contrast on gradients and skeuomorphic faces; it reports them as "incomplete". For these, the PR states the measured contrast of the worst point (any contrast checker on a screenshot).
- A PR that changes UI adds an **Accessibility** note: keyboard path tested, names, contrast measured.
