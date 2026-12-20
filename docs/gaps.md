# Where fader-ui falls short of its target

> **Last updated:** 2026-12-18 · **Target:** the shadcn/ui catalogue (2026-12-18) plus our hardware components (`parity/catalog.ts`) · **Status:** [`parity.md`](parity.md)

This is the work list agents pick from (`AGENTS.md` rule 4, `pick-gap` skill): take the highest-ranked entry that is **ready** (everything in *Needs* is merged) and that no open PR or branch is working on. Foundations come before components that need them.

When you close an entry, remove its row in the same PR and run `bun run parity`; `bun run check` fails if this list and the source tree disagree. When you learn something that changes an estimate or a dependency, update the row. Re-rank only in a `docs:` PR of its own.

*Size* is agent effort (S under ~1 h, M a few hours, L a day or more). It is a guess until F4 calibrates it. **Human** marks what an agent cannot finish alone.

## Foundations

| # | Id | Gap | Needs | Notes |
|---|---|---|---|---|
| F2 | `theme-customization` | RFC: how consumers customise colours (accent ramps, `[data-accent]`, a `createTheme` helper or documented token overrides). | F1 | Operator asked for this after the light and dark themes. RFC first, no code. |
| F3 | `distribution` | Decide package name, npm publishing and versioning (changesets?). The licence is decided: MIT (2026-12-18). | - | **Human**: the operator decides. Until then the package stays `private`. |
| F4 | `calibration` | After 10 merged component PRs, compare *Size* with real PR durations and recalibrate. | 10 PRs | Record the method and numbers in this file's header. |
| F6 | `focus-ring` | Add the `shadow-focus-edge` token (the edge tone filling the gap and a hairline outside the ring) and draw the focus of every component that exists by then in two tones, as `docs/standards/accessibility.md` *Visual* 2 says: move each raised instrument's wall inside its box (Keycap's today) and its own shadows off the focused element. Also default Keycap's tone to the theme's neutral (keycap spec, *Tones*). | F5 | Code PR after the rules PR. Compute the shadow's spread in `tokens.ts` from `focus-gap`, `border-width-focus` and `border-width-hairline` so it cannot drift. The focus pair in `scripts/contrast.ts` already checks the two tones; also measure, on a screenshot, the ring against the gap under a raised key, where the wall's drop shadow darkens the edge tone. |

## Components

Every component below also needs F5: it is built on the visual-language tokens and standards, not on the provisional ones. F6 does not block them: until it lands they draw the focus ring alone, and F6 adds the edge to every component that exists by then.

| # | Id | Component | P | Size | Base UI | Needs | Notes |
|---:|---|---|---:|---|---|---|---|
| 1 | `button` | Button | 1 | M | button | - | The raised glass tint sits above floating (decided in PR #17), so the secondary button's hover is its own step above raised: this PR defines it. |
| 2 | `toggle` | Toggle | 1 | S | toggle | - |  |
| 3 | `label` | Label | 1 | S | field | - |  |
| 4 | `input` | Input | 1 | S | input | - |  |
| 5 | `checkbox` | Checkbox | 1 | S | checkbox | - |  |
| 6 | `separator` | Separator | 1 | S | separator | - |  |
| 7 | `kbd` | Kbd | 1 | S | custom | - |  |
| 8 | `badge` | Badge | 1 | S | custom | - |  |
| 9 | `spinner` | Spinner | 1 | S | custom | - |  |
| 10 | `slider` | Slider | 1 | M | slider | - | Instrument: groove, fill and thumb from the [fader spec](specs/fader.md), *Reuse by Slider and Progress*. |
| 11 | `led` | Led | 1 | S | custom | - | Standalone status light; reused by Keycap and Switch. |
| 12 | `switch` | Switch | 1 | M | switch | `led` | Instrument: sunken pill track with its own bezel, a sliding cap, the orange fill when on and an optional LED. |
| 13 | `card` | Card | 1 | S | custom | - | Glass surface by default (header, body, footer); `variant="module"` is the opaque hardware panel that hosts instruments. |
| 14 | `fader` | Fader | 1 | M | slider | `slider` | Vertical channel fader with a scale ([spec](specs/fader.md)). |
| 15 | `knob` | Knob | 1 | L | slider | `slider` | Rotary control with a tick scale; linear drag and keyboard input ([spec](specs/knob.md)). |
| 16 | `field` | Field | 2 | M | field | `label`, `input` |  |
| 17 | `textarea` | Textarea | 2 | S | custom | `label`, `input` |  |
| 18 | `radio-group` | RadioGroup | 2 | S | radio-group | - |  |
| 19 | `toggle-group` | ToggleGroup | 2 | S | toggle-group | - |  |
| 20 | `button-group` | ButtonGroup | 2 | S | toolbar | - |  |
| 21 | `select` | Select | 2 | M | select | - |  |
| 22 | `native-select` | NativeSelect | 2 | S | custom | - |  |
| 23 | `tooltip` | Tooltip | 2 | S | tooltip | - |  |
| 24 | `popover` | Popover | 2 | S | popover | - |  |
| 25 | `dialog` | Dialog | 2 | M | dialog | - |  |
| 26 | `alert-dialog` | AlertDialog | 2 | S | alert-dialog | - |  |
| 27 | `dropdown-menu` | DropdownMenu | 2 | M | menu | - |  |
| 28 | `tabs` | Tabs | 2 | M | tabs | - |  |
| 29 | `accordion` | Accordion | 2 | S | accordion | - |  |
| 30 | `collapsible` | Collapsible | 2 | S | collapsible | - |  |
| 31 | `progress` | Progress | 2 | S | progress | - | Instrument: groove and fill from the [fader spec](specs/fader.md), *Reuse by Slider and Progress*. |
| 32 | `level-meter` | LevelMeter | 2 | M | meter | - | Segmented level meter and dotted speaker-grille display. |
| 33 | `alert` | Alert | 2 | S | custom | - |  |
| 34 | `avatar` | Avatar | 2 | S | avatar | - |  |
| 35 | `skeleton` | Skeleton | 2 | S | custom | - |  |
| 36 | `toast` | Toast | 2 | M | toast | - |  |
| 37 | `input-group` | InputGroup | 2 | M | custom | `label`, `input` |  |
| 38 | `flip-clock` | FlipClock | 2 | L | custom | - | Split-flap digits for times and counters; reduced-motion fallback. |
| 39 | `dot-matrix` | DotMatrix | 2 | L | custom | - | Dot-matrix screen that renders glyphs and pixel art. |
| 40 | `form` | Form | 3 | M | form | - |  |
| 41 | `combobox` | Combobox | 3 | L | combobox | - |  |
| 42 | `command` | Command | 3 | L | autocomplete | - |  |
| 43 | `context-menu` | ContextMenu | 3 | M | context-menu | - |  |
| 44 | `menubar` | Menubar | 3 | M | menubar | - |  |
| 45 | `navigation-menu` | NavigationMenu | 3 | L | navigation-menu | - |  |
| 46 | `hover-card` | HoverCard | 3 | S | preview-card | - |  |
| 47 | `sheet` | Sheet | 3 | M | dialog | - |  |
| 48 | `drawer` | Drawer | 3 | M | drawer | - |  |
| 49 | `scroll-area` | ScrollArea | 3 | S | scroll-area | - |  |
| 50 | `breadcrumb` | Breadcrumb | 3 | S | custom | - |  |
| 51 | `pagination` | Pagination | 3 | S | custom | - |  |
| 52 | `table` | Table | 3 | M | custom | - |  |
| 53 | `input-otp` | OtpInput | 3 | M | otp-field | - |  |
| 54 | `empty` | Empty | 3 | S | custom | - |  |
| 55 | `item` | Item | 3 | S | custom | - |  |
| 56 | `aspect-ratio` | AspectRatio | 3 | S | custom | - |  |
| 57 | `resizable` | Resizable | 3 | L | custom | - |  |
| 58 | `sidebar` | Sidebar | 3 | L | custom | - |  |
| 59 | `direction` | DirectionProvider | 3 | S | direction-provider | - |  |
| 60 | `calendar` | Calendar | 4 | L | custom | - |  |
| 61 | `carousel` | Carousel | 4 | L | custom | - |  |
| 62 | `chart` | Chart | 4 | L | custom | - |  |
| 63 | `message` | Message | 4 | M | custom | - |  |
| 64 | `bubble` | Bubble | 4 | S | custom | - |  |
| 65 | `message-scroller` | MessageScroller | 4 | M | scroll-area | - |  |
| 66 | `attachment` | Attachment | 4 | S | custom | - |  |
| 67 | `code-block` | CodeBlock | 4 | M | custom | - |  |
| 68 | `marker` | Marker | 4 | S | custom | - |  |
| 69 | `questionnaire` | Questionnaire | 4 | M | radio-group | - |  |
| 70 | `trace` | Trace | 4 | M | collapsible | - |  |
| 71 | `led-activity` | LedActivity | 4 | M | custom | `led` | Blinking, pulsing and chasing activity lights for `Led`, deferred in the [LED spec](specs/led.md). Must meet WCAG 2.2.2 (pause, stop, hide) and 2.3.1 (three flashes), and respect reduced motion. Spec needed; it may rename this item, or remove it and fold the modes into `Led`. |
