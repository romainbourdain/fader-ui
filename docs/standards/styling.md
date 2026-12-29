# Styling

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as in RFC 2119 and RFC 8174. `AGENTS.md` rule 10 carries the short form.

## Decision

Plain CSS: CSS Modules per component, design tokens as CSS custom properties, cascade layers, compiled into one stylesheet (`fader-ui/styles.css`). Consumers import one file and need no build plugin, Tailwind or runtime; it works with SSR and React Server Components. Decided in [RFC-0001](../rfcs/0001-styling.md), with the alternatives considered.

## Tokens

1. `src/tokens/tokens.ts` is the only place raw values are written: colours, lengths, shadows, fonts, durations, easings, z-indexes and textures. A texture is an image generated in code in `tokens.ts`, never a bitmap file; `--fader-texture-grain` is the only one. `bun run tokens` writes `src/styles/tokens.css`; `tokens:check` fails CI when it is stale.
2. Token names are `kebab-case`, read from general to specific and name a role, not a size: `color-orange-face-top`, `shadow-raised-high-pressed`, `radius-key`, `duration-press`. The CSS name is `--fader-<name>`.
3. `base` holds theme-independent tokens; `light` and `dark` hold the same names with different values (the type system enforces it). A component MUST work in every theme without theme-specific CSS.
4. Add a token when a value is a design decision someone may want to change or theme. A one-off geometric value inside a component (`line-height: 1.1`, `0.75` in a `calc()`) MAY stay a plain number.
5. Colours inside tokens SHOULD use hex for opaque colours and `rgb(r g b / a%)` for translucent ones.

## Component CSS

1. One `<Component>.module.css` per component, wrapped in `@layer fader.components { ... }`. Interaction and state rules (`:active`, `[data-pressed]`, `[data-disabled]`, reduced motion) go in `@layer fader.states`.
2. Style Base UI's state through its data attributes (`[data-pressed]`, `[data-checked]`, `[data-dragging]`, `[data-disabled]`, `[data-orientation]`) and CSS variables (for example `--anchor-width`), not through extra React state.
3. Variants are `data-*` attributes set by the component (`data-tone="orange"`, `data-size="lg"`), each mapping to private custom properties (`--_face`, `--_wall`) at the top of the rule. Do not multiply classes per variant.
4. Values computed at runtime (a knob's angle, a meter's level) go through inline custom properties: `style={{ '--_angle': `${deg}deg` }}`. ESLint rejects any other inline style key.
5. Variables that Base UI sets on its parts (`--anchor-width`, `--available-height`, `--transform-origin`, `--accordion-panel-height`, `--active-tab-left`, `--toast-index` and the like) may be read with `var()`; never set or override them. Stylelint enforces both: `BASE_UI_VARS` in `stylelint.config.js` lists the exact names, and a declaration of any custom property other than `--fader-*` or `--_*` fails.
6. Classes are camelCase (`.root`, `.ledLight`). The build names them `fader-<component>-<class>` so consumers and tests can target them; never rely on a hash.
7. No `!important`, no `px` (use `rem` tokens; hairlines use `--fader-border-width-hairline`), no raw colours, shadows, fonts, z-indexes or durations: stylelint enforces all of these in `src/**/*.css` except the generated token file.

## The look

[`docs/specs/visual-language.md`](../specs/visual-language.md) defines how fader-ui looks and moves: two registers (instruments and glass) and one surface outside both (the flat colour card), materials, light, elevation, colour roles, shape, typography and motion. `src/tokens/tokens.ts` holds its values by role. Read the spec before styling a component, and use the tokens of the role you need; these rules say how to draw them in CSS.

**Instruments** (Keycap and its key bed, Knob, Fader, Slider, Progress, Switch, Led, Level meter, Flip clock, Dot matrix, Kbd, Card `module`, Lever switch, Rotary selector, Pad, Gauge, Tube digits, Photo, Embossed label, Rack, Channel strip):

- A material is chosen with `data-tone` and mapped to private roles at the top of the rule: `--_face`, `--_face-top`, `--_wall`, `--_rim`, `--_text` from `--fader-color-<material>-<role>`. An instrument whose tone is not set uses the neutral default, `--fader-color-neutral-*`, which is cream in both themes; ink is chosen with `data-tone`.
- A face is `linear-gradient(180deg, var(--_face-top), var(--_face))`; its rim is a hairline top border in `--_rim`, which follows the rounded corners. The face of a Card `module` panel and the face of a keycap, and no other face, carry the grain, `--fader-texture-grain`, over that gradient. The token is the pattern itself: one fixed generated image with its strength built in (a speck is at most about 1.1:1 from the face under it), the same on every render, never random at runtime, never animated, and removed in forced colours. A module panel also has a lower lip in `--_wall`, `--fader-depth-panel-lip` thick, which follows the bottom corners. A keycap's face has a dish line just inside its edge, and its wall one sheen. The grain, the lip, the dish line and the sheen are background layers of the element that draws the face or the wall, borders, or further pseudo-elements, never a second shadow.
- A raised control is a face plus a wall, both on pseudo-elements (wall `::before` at `--fader-z-control-wall`, face `::after` at `--fader-z-control-face`), and the root's own background and `box-shadow` stay empty (the focus edge uses the root's `box-shadow`). The wall sits inside the root's box, below the face, so the focus ring goes round both. A transformed root is a stacking context, so its background would paint *under* negative z-index children and the wall would cover the face (this happened in the Keycap pilot; the visual tests caught it).
- The wall height is `--fader-depth-raised-high`, `--fader-depth-raised-low` or the key wall, `--fader-depth-key-wall`. Keycap alone reads the key wall; `--fader-depth-raised-high` stays for the fader cap, the pad and the channel strip. A keycap stays at the raised-high level: only its wall height differs, and its shadows are `--fader-shadow-raised-high-*`. What follows applies to all three depths. Pressed travels `depth × --fader-depth-press-travel`, latched `depth × --fader-depth-latch-travel`, with the level's `-pressed` and `-latched` shadows. Going down uses `--fader-easing-out`; the springy `--fader-easing-press` is on the rest state, so it only plays on the way back up.
- A lit light sets both `color` and `background-color` to its `--fader-color-light-*` token and uses `box-shadow: var(--fader-shadow-glow)`; unlit, it is `--fader-color-lens` with `--fader-shadow-lens`. The two shadow lists line up, so the halo fades with `--fader-duration-light-on` and `--fader-duration-light-off`. The lens always has a `--fader-color-lens-rim` line, which keeps a light at 3:1 on pale faces.
- Wells and tracks are `--fader-color-well` with `--fader-shadow-sunken` or `-sunken-deep`, and a `--fader-color-well-edge` line so their boundary reaches 3:1 on any face.

**Glass** (every other component; the flat colour card, Card `flat`, is in neither list):

- A glass part is a tint (`--fader-color-glass-surface`, `-inset`, `-raised`, `-floating`) over `backdrop-filter: blur(var(--fader-blur-glass-surface))` (floating: `--fader-blur-glass-floating`), with a hairline rim in `--fader-color-glass-rim` (a border) and, outside it, `--fader-color-glass-outline` (an `outline`, which the focus ring replaces while focused). No wall, bevel or gloss; only floating glass casts `--fader-shadow-floating`.
- Under `@media (prefers-reduced-transparency: reduce)`, under `@supports not (backdrop-filter: blur(0))` and in forced colours, a tint becomes its `-opaque` token and the blur is removed. The scrim keeps its colour and loses its blur.
- Hue on glass is a tinted plate (`--fader-color-plate-*` with its `-text`), never a material face. The flat colour card is neither glass nor a material face: it is one flat colour role per accent, `--fader-color-flat-<accent>`, with its `-hover`, `-text` and `-text-muted` roles, and it has no gradient, rim, wall, lip, grain, shadow or blur.
- A link has the text colour of where it sits and an underline. It never takes an accent text shade. In a list made only of links (a navigation bar, a footer column) the underline MAY show on hover and on focus only.

**Shared:**

- `box-shadow` takes exactly one token (stylelint rejects a list of tokens or a composed shadow). When a part needs another line, draw it with a border or an outline.
- Radii come from the role: `--fader-radius-key`, `-fader-cap`, `-kbd`, `-control`, `-inner`, `-check`, `-panel`, `-card`, `-pill`. `-control` is for fields and option rows only. `-inner` is for small shapes inside a surface that are not fields, and for a frame at a card's inset. `-card` is for glass and flat cards, dialogs and drawers. `-panel` is for modules and the smaller glass surfaces; the rack tray's radius stays derived (the panel radius plus the tray's padding). Nested corners stay concentric. A surface's padding is a value of its own, not `-panel` minus `-control`.
- Type follows the role. The mono family, `--fader-font-family-mono`, is used by the label role only (visual-language *Typography*). A title on glass takes `--fader-font-weight-title-glass`. On glass, selection does not change `font-weight`; a selected legend printed on an instrument MAY change weight (the rotary selector's does).
- Motion uses the duration of its row in the spec (`--fader-duration-press`, `-hover`, `-enter` …) and is removed under `prefers-reduced-motion`.

## Layers

`src/styles/index.css` declares `@layer fader.reset, fader.tokens, fader.base, fader.components, fader.states;`. Consumers' unlayered CSS overrides everything in fader-ui without specificity fights, and a consumer using its own layers can order `fader` among them.
