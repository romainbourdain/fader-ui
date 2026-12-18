# Where fader-ui falls short of its target

> **Last updated:** 2026-12-18 · **Target:** the shadcn/ui catalogue (2026-12-18) plus our hardware components (`parity/catalog.ts`) · **Status:** [`parity.md`](parity.md)

This is the work list agents pick from (`AGENTS.md` rule 4, `pick-gap` skill): take the highest-ranked entry that is **ready** (everything in *Needs* is merged) and that no open PR or branch is working on. Foundations come before components that need them.

When you close an entry, remove its row in the same PR and run `bun run parity`; `bun run check` fails if this list and the source tree disagree. When you learn something that changes an estimate or a dependency, update the row. Re-rank only in a `docs:` PR of its own.

*Size* is agent effort (S under ~1 h, M a few hours, L a day or more). It is a guess until F4 calibrates it. **Human** marks what an agent cannot finish alone.

## Foundations

| # | Id | Gap | Needs | Notes |
|---|---|---|---|---|
| F1 | `visual-language` | Write `docs/specs/visual-language.md`: materials, light direction, depth, glass, colour roles, typography, motion. Then refine `src/tokens/tokens.ts` from it (separate PR). | - | Observer session (`observe` skill) on the operator's reference screenshots and openbot.run. Blocks every *spec* entry below. |
| F2 | `theme-customization` | RFC: how consumers customise colours (accent ramps, `[data-accent]`, a `createTheme` helper or documented token overrides). | F1 | Operator asked for this after the light and dark themes. RFC first, no code. |
| F3 | `distribution` | Decide package name, licence, npm publishing and versioning (changesets?). | - | **Human**: the operator decides. Until then the package stays `private`. |
| F4 | `calibration` | After 10 merged component PRs, compare *Size* with real PR durations and recalibrate. | 10 PRs | Record the method and numbers in this file's header. |

## Components

| # | Id | Component | P | Size | Base UI | Needs | Notes |
|---:|---|---|---:|---|---|---|---|
| 1 | `keycap` | Keycap | 1 | M | toggle | `docs/specs/keycap.md` | Pilot component: proves tokens, layers, Base UI, stories, visual and axe tests end to end. |
| 2 | `button` | Button | 1 | M | button | - |  |
| 3 | `toggle` | Toggle | 1 | S | toggle | - |  |
| 4 | `label` | Label | 1 | S | field | - |  |
| 5 | `input` | Input | 1 | S | input | - |  |
| 6 | `checkbox` | Checkbox | 1 | S | checkbox | - |  |
| 7 | `separator` | Separator | 1 | S | separator | - |  |
| 8 | `kbd` | Kbd | 1 | S | custom | - |  |
| 9 | `badge` | Badge | 1 | S | custom | - |  |
| 10 | `spinner` | Spinner | 1 | S | custom | - |  |
| 11 | `slider` | Slider | 1 | M | slider | - |  |
| 12 | `led` | Led | 1 | S | custom | spec F1 + `docs/specs/led.md` | Standalone status light; reused by Keycap and Switch. |
| 13 | `switch` | Switch | 1 | M | switch | spec F1 + `docs/specs/switch.md`, `led` | Hardware toggle look (pill with a sliding cap). |
| 14 | `card` | Card | 1 | S | custom | spec F1 + `docs/specs/card.md` | Hardware panel: the base surface of every module. |
| 15 | `fader` | Fader | 1 | M | slider | spec F1 + `docs/specs/fader.md`, `slider` | Vertical channel fader with a scale. |
| 16 | `knob` | Knob | 1 | L | slider | spec F1 + `docs/specs/knob.md`, `slider` | Rotary control with a tick scale; angular pointer and keyboard input. |
| 17 | `field` | Field | 2 | M | field | `label`, `input` |  |
| 18 | `textarea` | Textarea | 2 | S | custom | `label`, `input` |  |
| 19 | `radio-group` | RadioGroup | 2 | S | radio-group | - |  |
| 20 | `toggle-group` | ToggleGroup | 2 | S | toggle-group | - |  |
| 21 | `button-group` | ButtonGroup | 2 | S | toolbar | - |  |
| 22 | `select` | Select | 2 | M | select | `card` |  |
| 23 | `native-select` | NativeSelect | 2 | S | custom | - |  |
| 24 | `tooltip` | Tooltip | 2 | S | tooltip | `card` |  |
| 25 | `popover` | Popover | 2 | S | popover | `card` |  |
| 26 | `dialog` | Dialog | 2 | M | dialog | - |  |
| 27 | `alert-dialog` | AlertDialog | 2 | S | alert-dialog | - |  |
| 28 | `dropdown-menu` | DropdownMenu | 2 | M | menu | `card` |  |
| 29 | `tabs` | Tabs | 2 | M | tabs | - |  |
| 30 | `accordion` | Accordion | 2 | S | accordion | - |  |
| 31 | `collapsible` | Collapsible | 2 | S | collapsible | - |  |
| 32 | `progress` | Progress | 2 | S | progress | - |  |
| 33 | `level-meter` | LevelMeter | 2 | M | meter | spec F1 + `docs/specs/level-meter.md`, `led` | Segmented level meter and dotted speaker-grille display. |
| 34 | `alert` | Alert | 2 | S | custom | - |  |
| 35 | `avatar` | Avatar | 2 | S | avatar | - |  |
| 36 | `skeleton` | Skeleton | 2 | S | custom | - |  |
| 37 | `toast` | Toast | 2 | M | toast | - |  |
| 38 | `input-group` | InputGroup | 2 | M | custom | `label`, `input` |  |
| 39 | `flip-clock` | FlipClock | 2 | L | custom | spec F1 + `docs/specs/flip-clock.md` | Split-flap digits for times and counters; reduced-motion fallback. |
| 40 | `dot-matrix` | DotMatrix | 2 | L | custom | spec F1 + `docs/specs/dot-matrix.md` | Dot-matrix screen that renders glyphs and pixel art. |
| 41 | `form` | Form | 3 | M | form | - |  |
| 42 | `combobox` | Combobox | 3 | L | combobox | `card` |  |
| 43 | `command` | Command | 3 | L | autocomplete | - |  |
| 44 | `context-menu` | ContextMenu | 3 | M | context-menu | `card` |  |
| 45 | `menubar` | Menubar | 3 | M | menubar | - |  |
| 46 | `navigation-menu` | NavigationMenu | 3 | L | navigation-menu | - |  |
| 47 | `hover-card` | HoverCard | 3 | S | preview-card | `card` |  |
| 48 | `sheet` | Sheet | 3 | M | dialog | - |  |
| 49 | `drawer` | Drawer | 3 | M | drawer | - |  |
| 50 | `scroll-area` | ScrollArea | 3 | S | scroll-area | - |  |
| 51 | `breadcrumb` | Breadcrumb | 3 | S | custom | - |  |
| 52 | `pagination` | Pagination | 3 | S | custom | - |  |
| 53 | `table` | Table | 3 | M | custom | - |  |
| 54 | `input-otp` | OtpInput | 3 | M | otp-field | - |  |
| 55 | `empty` | Empty | 3 | S | custom | - |  |
| 56 | `item` | Item | 3 | S | custom | - |  |
| 57 | `aspect-ratio` | AspectRatio | 3 | S | custom | - |  |
| 58 | `resizable` | Resizable | 3 | L | custom | - |  |
| 59 | `sidebar` | Sidebar | 3 | L | custom | - |  |
| 60 | `direction` | DirectionProvider | 3 | S | direction-provider | - |  |
| 61 | `calendar` | Calendar | 4 | L | custom | - |  |
| 62 | `carousel` | Carousel | 4 | L | custom | - |  |
| 63 | `chart` | Chart | 4 | L | custom | - |  |
| 64 | `message` | Message | 4 | M | custom | - |  |
| 65 | `bubble` | Bubble | 4 | S | custom | - |  |
| 66 | `message-scroller` | MessageScroller | 4 | M | scroll-area | - |  |
| 67 | `attachment` | Attachment | 4 | S | custom | - |  |
| 68 | `code-block` | CodeBlock | 4 | M | custom | - |  |
| 69 | `marker` | Marker | 4 | S | custom | - |  |
| 70 | `questionnaire` | Questionnaire | 4 | M | radio-group | - |  |
| 71 | `trace` | Trace | 4 | M | collapsible | - |  |
