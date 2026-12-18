# Styling

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as in RFC 2119 and RFC 8174. `AGENTS.md` rule 10 carries the short form.

## Decision

Plain CSS: CSS Modules per component, design tokens as CSS custom properties, cascade layers, compiled into one stylesheet (`fader-ui/styles.css`). Consumers import one file and need no build plugin, Tailwind or runtime; it works with SSR and React Server Components. Decided in [RFC-0001](../rfcs/0001-styling.md), with the alternatives considered.

## Tokens

1. `src/tokens/tokens.ts` is the only place raw values are written: colours, lengths, shadows, fonts, durations, easings, z-indexes. `bun run tokens` writes `src/styles/tokens.css`; `tokens:check` fails CI when it is stale.
2. Token names are `kebab-case` and read from general to specific: `color-key-orange-top`, `shadow-key-ambient-pressed`, `duration-fast`. The CSS name is `--fader-<name>`.
3. `base` holds theme-independent tokens; `light` and `dark` hold the same names with different values (the type system enforces it). A component MUST work in every theme without theme-specific CSS.
4. Add a token when a value is a design decision someone may want to change or theme. A one-off geometric value inside a component (`line-height: 1.1`, `0.75` in a `calc()`) MAY stay a plain number.
5. Colours inside tokens SHOULD use hex for opaque colours and `rgb(r g b / a%)` for translucent ones.

## Component CSS

1. One `<Component>.module.css` per component, wrapped in `@layer fader.components { ... }`. Interaction and state rules (`:active`, `[data-pressed]`, `[data-disabled]`, reduced motion) go in `@layer fader.states`.
2. Style Base UI's state through its data attributes (`[data-pressed]`, `[data-checked]`, `[data-dragging]`, `[data-disabled]`, `[data-orientation]`) and CSS variables (for example `--anchor-width`), not through extra React state.
3. Variants are `data-*` attributes set by the component (`data-tone="orange"`, `data-size="lg"`), each mapping to private custom properties (`--_top`, `--_side`) at the top of the rule. Do not multiply classes per variant.
4. Values computed at runtime (a knob's angle, a meter's level) go through inline custom properties: `style={{ '--_angle': `${deg}deg` }}`. ESLint rejects any other inline style key.
5. Classes are camelCase (`.root`, `.ledLight`). The build names them `fader-<component>-<class>` so consumers and tests can target them; never rely on a hash.
6. No `!important`, no `px` (use `rem` tokens; hairlines use `--fader-border-width-hairline`), no raw colours, shadows, fonts, z-indexes or durations: stylelint enforces all of these in `src/**/*.css` except the generated token file.

## The hardware look

The visual language (materials, light direction, depth, glass) will be described in `docs/specs/visual-language.md` (gap F1 in [gaps.md](../gaps.md)). Until it lands, follow these defaults:

- Light comes from above: highlights on top edges (`inset` light shadow, top-down highlight gradient), shade and drop shadows below.
- A raised control is a face plus a side wall offset by `--fader-key-depth`. Pressing moves the face down and shortens the wall; it never only changes colour.
- Put both the wall (`::before`, `--fader-z-control-wall`) and the face (`::after`, `--fader-z-control-face`) on pseudo-elements, and keep the root's own background empty. A transformed root is a stacking context, so its background would paint *under* negative z-index children and the wall would cover the face (this happened in the Keycap pilot; the visual tests caught it).
- Indicators (LEDs, screens) glow through `shadow-*-glow` tokens and have an "off" look that is still visible.
- Motion is short and physical (`duration-fast`, `easing-press`) and is removed under `prefers-reduced-motion`.

## Layers

`src/styles/index.css` declares `@layer fader.reset, fader.tokens, fader.base, fader.components, fader.states;`. Consumers' unlayered CSS overrides everything in fader-ui without specificity fights, and a consumer using its own layers can order `fader` among them.
