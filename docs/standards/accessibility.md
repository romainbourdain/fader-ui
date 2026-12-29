# Accessibility

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as in RFC 2119 and RFC 8174. `AGENTS.md` rule 18 carries the short form.

Target: **WCAG 2.2 level AA** for every component, in every theme.

## Behaviour

1. Build on the Base UI part that matches the pattern; it provides roles, ARIA state and keyboard handling that follow the WAI-ARIA Authoring Practices. Do not override its ARIA unless the spec says why.
2. Custom controls without a Base UI part (dot-matrix screen, split-flap display) MUST follow the matching APG pattern, or be presentational with a text alternative.
3. Every control is usable by keyboard alone, with no keyboard trap. Hardware controls follow their closest pattern: a knob or fader is a `slider` (arrows, Page Up/Down, Home/End), a keycap is a toggle button (Space/Enter).
4. Every interactive element has an accessible name. A visible label is the name, or starts the name. Decorative parts (LEDs, glyphs, textures, screws) are `aria-hidden`.

## Visual

1. Text contrast at least 4.5:1 (3:1 for large text, 24 px or 18.7 px bold); control boundaries, indicators and focus rings at least 3:1 against what is next to them. Check against the darkest and lightest point of gradient faces, and check translucent glass over the worst backdrop, from pure black to pure white (a stack of glass is measured as the whole stack). On the two grained faces (a module panel, a keycap), check against the lightest and the darkest speck at those points; a speck is at most about 1.1:1 from the face under it.
2. Focus is always visible, and the same in both registers: a two-tone ring offset from the control (visual-language *Focus*). The ring is `outline: var(--fader-border-width-focus) solid var(--fader-color-focus)` with `outline-offset: var(--fader-focus-gap)`. The second tone, `--fader-color-focus-edge` (a pale edge in the light theme, a dark one in the dark theme), fills the gap and a hairline outside the ring, through the `--fader-shadow-focus-edge` token, so that one of the two tones reaches 3:1 against any material, glass tint, flat colour or canvas. On a raised instrument the ring goes round the wall as well as the face: the wall sits inside the focused element's box, so the ring never lies on the wall. The edge takes the focused element's `box-shadow` (one token per `box-shadow`), so that element keeps its own shadows on a pseudo-element or a child, never on itself. It is never replaced by a glow.
3. State is never shown by colour alone: a pressed key also sits lower, a lit LED also glows, a checked switch also moves. A link is identified by its underline, not by a hue (visual-language *Accessibility*, *Links*). The corner brackets of a selected option row are an addition and never the only cue.
4. Target size at least 24 by 24 CSS px (WCAG 2.5.8).
5. Under `prefers-reduced-motion: reduce`, transitions and flips are removed or replaced by an instant change.
6. Under `prefers-reduced-transparency: reduce`, and where background blur is unsupported, glass is opaque (its `-opaque` token). In forced colours, components make glass opaque themselves and draw borders, checked and selected states and the highlight marker in system colours.

## Checks

- Every story is checked with axe (WCAG 2.0, 2.1 and 2.2 A/AA tags) in light and dark, in Storybook (a11y addon, `test: 'error'`) and in `bun run test:visual`.
- axe cannot measure contrast on gradients, skeuomorphic faces or translucent glass; it reports them as "incomplete". Token pairs are computed by `bun run contrast` and guarded by `scripts/contrast.test.ts`: a PR that adds a colour role a component relies on adds its pair there. Pairs on a grained face are computed at the grain's extremes; the flat colours, at rest and on hover, and the dark knob finish add their pairs. For anything else, the PR states the measured contrast of the worst point (any contrast checker on a screenshot).
- A PR that changes UI adds an **Accessibility** note: keyboard path tested, names, contrast measured.
