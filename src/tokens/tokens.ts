/**
 * Design tokens: the single source of truth for every raw value in fader-ui.
 *
 * `bun run tokens` writes src/styles/tokens.css from this file; CI fails when the CSS is stale.
 * Component CSS may only reference these through var(--fader-<name>) (enforced by stylelint).
 *
 * The values implement docs/specs/visual-language.md (*For the tokens PR*) as amended by
 * docs/specs/visual-refresh.md (steps 1 to 4 of its *Order of work*: colour, shape, type and material). They are fader-ui's own
 * picks, not measured from any other product. `bun run contrast` prints every contrast pair
 * the spec requires, and scripts/contrast.test.ts fails when a value drops below its minimum.
 */

const palette = {
  white: '#ffffff',

  // Cream: a warm off-white plastic, the default neutral material in both themes.
  cream50: '#fdfbf6',
  cream100: '#f6f1e6',
  cream150: '#ede7d9',
  cream400: '#aba18b',
  cream450: '#a29781',

  // Greys of the stage (canvas, chassis, glass edges, chrome text): no hue, so that the materials carry all the
  // colour (visual-refresh S1).
  grey50: '#f4f4f3',
  grey150: '#e5e5e3',
  grey250: '#d5d5d3',
  grey350: '#bcbbb8',
  grey400: '#a8a7a5',
  grey450: '#9a9998',
  grey500: '#838280',
  grey600: '#6a6968',

  // Ink: a charcoal with at most a trace of warmth, close to black (visual-refresh S1: not a brown-grey).
  ink400: '#575655',
  ink450: '#4b4a49',
  // The ink material in the dark theme, lifted off the near-black canvas: face-top, face and wall.
  ink480: '#403f3e',
  ink490: '#353433',
  ink500: '#333231',
  ink590: '#282827',
  ink600: '#272626',
  ink700: '#232322',
  ink800: '#1a1919',
  ink850: '#151414',
  ink900: '#111110',
  ink925: '#0e0e0d',
  ink950: '#0a0a0a',

  // Accents: clean and saturated, each face close to its lit end so the top does not wash out (visual-refresh S5).
  // The flat colours: a clean pastel of each accent, and its hover step, for the flat colour card.
  orange200: '#ffa56e',
  orange250: '#f99a62',
  orange300: '#ff853f',
  orange350: '#fc7f3a',
  orange400: '#ff7026',
  orange450: '#f96c22',
  orange650: '#a83e0c',
  orange700: '#b1430e',
  orange800: '#8c3712',
  orange950: '#331708',

  lilac150: '#cfb4f9',
  lilac175: '#c5a8f4',
  lilac200: '#d6bcfa',
  lilac250: '#cdb0f6',
  lilac300: '#c7a6f7',
  lilac350: '#bd9af2',
  lilac600: '#8456c9',
  lilac650: '#7a4ec0',
  lilac800: '#5b3a92',
  lilac850: '#56378b',
  lilac900: '#3f2a5c',

  teal150: '#84d6c7',
  teal175: '#77ccbc',
  teal200: '#8ad5c8',
  teal250: '#7ccabd',
  teal300: '#6fc7b8',
  teal350: '#62bbac',
  teal600: '#2f8577',
  teal650: '#2a7a6d',
  teal800: '#1e5a51',
  teal950: '#163a34',

  coral150: '#fca595',
  coral175: '#f69a89',
  coral200: '#fba898',
  coral250: '#f8a392',
  coral300: '#f88f7e',
  coral350: '#f38b79',
  coral600: '#c2594a',
  coral650: '#b55042',
  coral800: '#9a3a2e',
  coral950: '#4a1f1a',

  amber200: '#fff3b0',
  amber300: '#ffe27a',
  amber500: '#ffb020',

  green400: '#5fd67a',
  red400: '#ff4d5e',
} as const;

/**
 * The grain of a moulded face (visual-language *Grain*): a module panel's and a keycap's, and nothing else.
 * It is drawn here, in code: one square tile of specks, each one CSS pixel, dark or light, at one of a few
 * strengths. A fixed seed gives the same tile on every build, so the pattern is the same on every render
 * and visual baselines do not move. Its strength is built in: the strongest dark speck and the strongest
 * light speck each stay within 1.1:1 of every material face under them, which scripts/contrast.test.ts
 * guards, and every contrast pair on a grained face is measured at those two specks.
 */
const GRAIN_TILE = 64;
/** Nearly half the cells carry a speck: dense enough to read as a texture, never as dust on the face. */
const GRAIN_COVERAGE = 0.45;
/** Speck strengths, as opacities in percent, weakest first. The last of each list is the bound. */
const grainLevels = { dark: [1.4, 2.8, 4.2], light: [1, 2, 3] } as const;

/** The strongest speck of each kind, as a colour laid over a face: what scripts/contrast.ts measures at. */
export const grain = {
  darkest: `rgb(0 0 0 / ${grainLevels.dark[2]}%)`,
  lightest: `rgb(255 255 255 / ${grainLevels.light[2]}%)`,
} as const;

/** Mulberry32: a small seeded generator, so the grain needs no randomness at build time or at runtime. */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The grain tile as an SVG data URI: one path per strength, each speck a one-pixel dash. No two specks overlap. */
function grainTexture(): string {
  const next = seeded(0xfade);
  // One value per cell: 0 for none, 1 to 3 for a dark speck of that strength, -1 to -3 for a light one.
  const cells: number[] = [];
  for (let i = 0; i < GRAIN_TILE * GRAIN_TILE; i++) {
    const kind = next();
    const level = 1 + Math.floor(next() * 3);
    cells.push(kind >= GRAIN_COVERAGE ? 0 : kind < GRAIN_COVERAGE / 2 ? level : -level);
  }
  const at = (x: number, y: number) => cells[((y + GRAIN_TILE) % GRAIN_TILE) * GRAIN_TILE + ((x + GRAIN_TILE) % GRAIN_TILE)] ?? 0;
  // Two of the strongest specks of one kind never touch, across the tile's edges too: a chance cluster of
  // them would show as a mark that repeats with the tile, and the grain must never read as a pattern.
  for (let y = 0; y < GRAIN_TILE; y++) {
    for (let x = 0; x < GRAIN_TILE; x++) {
      const cell = at(x, y);
      if (Math.abs(cell) < 3) continue;
      const touching = [-1, 0, 1].some((dy) => [-1, 0, 1].some((dx) => (dx !== 0 || dy !== 0) && at(x + dx, y + dy) === cell));
      if (touching) cells[y * GRAIN_TILE + x] = Math.sign(cell) * 2;
    }
  }
  const strengths = [...grainLevels.dark.map((opacity) => ({ colour: '#000', opacity })), ...grainLevels.light.map((opacity) => ({ colour: '#fff', opacity }))];
  const paths = strengths.map(() => ({ d: '', x: 0, y: 0, run: 0 }));
  for (let y = 0; y < GRAIN_TILE; y++) {
    for (let x = 0; x < GRAIN_TILE; x++) {
      const cell = at(x, y);
      if (cell === 0) continue;
      const path = paths[cell > 0 ? cell - 1 : 2 - cell];
      if (!path) continue;
      // A speck right after the last one of its strength lengthens that dash; any other starts a new one.
      if (path.run > 0 && path.y === y && path.x === x) path.run += 1;
      else {
        if (path.run > 0) path.d += `h${path.run}`;
        path.d += path.d === '' ? `M${x} ${y}` : `m${x - path.x} ${y - path.y}`;
        path.run = 1;
      }
      path.x = x + 1;
      path.y = y;
    }
  }
  // The view box starts half a pixel up, so a dash drawn at a whole y fills exactly that row of pixels.
  const svg = [
    `<svg xmlns='http://www.w3.org/2000/svg' width='${GRAIN_TILE}' height='${GRAIN_TILE}' viewBox='0 -.5 ${GRAIN_TILE} ${GRAIN_TILE}' shape-rendering='crispEdges'>`,
    ...paths.map((path, i) => `<path stroke='${strengths[i]?.colour}' stroke-opacity='${Number(((strengths[i]?.opacity ?? 0) / 100).toFixed(4))}' d='${path.d}h${path.run}'/>`),
    '</svg>',
  ].join('');
  return `url("data:image/svg+xml,${svg.replace(/</g, '%3C').replace(/>/g, '%3E').replace(/#/g, '%23')}")`;
}

/** Theme-independent tokens. */
export const base = {
  'space-1': '0.25rem',
  'space-2': '0.5rem',
  'space-3': '0.75rem',
  'space-4': '1rem',
  'space-5': '1.5rem',
  'space-6': '2rem',

  // Radius by role, not by size (visual-language *Shape*). Nested shapes stay concentric.
  'radius-key': '1.125rem',
  // The radius of a Kbd, a miniature keycap: the keycap's ratio, about a fifth of its height. Decision
  // (operator, 2026-12-20, PR #31): the key radius would make the inline cap read as a pill.
  'radius-kbd': '0.3125rem',
  // The radius of a fader cap, one for both sizes: the key radius's ratio on the medium cap, about a fifth
  // of its length along the groove (a third on the small cap). Decision (operator, 2026-12-21, visual-language
  // *Shape*, PR #56): the key radius made the short cap read as a pill.
  'radius-fader-cap': '0.3125rem',
  // The radius of a glass field (inputs, text areas, select and combobox triggers, OTP cells) and of an
  // option row: about a third of a medium control's height (three tenths), so a field reads as a soft lozenge
  // beside pill buttons (visual-language *Shape*, visual-refresh S7). Nothing else reads it. Not more: a small
  // field is 2rem tall, and its corner must stay short of a pill's, an OTP cell's short of a circle's.
  'radius-control': '0.75rem',
  // Small shapes inside a surface that are not fields (a highlighted row's plate, the icon plate of an alert
  // or a toast, a skeleton block, a scroll area, a focus rectangle), and a frame or a nested card at a card's
  // inset: about a fifth of a medium control's height, the size the control radius had before it grew.
  'radius-inner': '0.5rem',
  // The radius of a checkbox's box. Decision (operator, 2026-12-20, PR #25): the control radius would make the
  // 1.25rem box read as a circle, which is the radio's shape.
  'radius-check': '0.25rem',
  // Module panels and the smaller glass surfaces (popovers, menus, list popups, hover cards, tooltips, toasts,
  // alerts, table containers): a little over the body text size.
  'radius-panel': '1.25rem',
  // Glass and flat cards, dialogs and drawers: nearly twice the body text size, whatever their size, so a
  // card reads rounder than a slab (visual-language *Shape*).
  'radius-card': '1.75rem',
  'radius-pill': '999rem',
  // The corners of a strip of label tape (embossed-label spec, *Proportions*): about a tenth of the tape's
  // height, smaller than the kbd radius, so the strip reads as cut tape and not as a key or a pill. In em,
  // because the tape follows the font size of the text around it.
  'radius-label-tape': '0.14em',

  // Depth: wall heights of the raised levels, and how far a control travels when pressed or latched.
  'depth-raised-high': '0.5rem',
  'depth-raised-low': '0.125rem',
  // The key wall, a depth of its own that Keycap alone reads (visual-language *Elevation levels*): about a
  // sixth of the key's height, wall included, at both key sizes, so that a key reads as a block and its
  // press and its latch can be seen. A keycap stays at the raised-high level and keeps its shadows.
  'depth-key-wall': '1.125rem',
  'depth-key-wall-lg': '1.5rem',
  // The lower lip of a module panel, in the wall shade: the slab's thickness, the same whatever the panel's
  // size, between a third and a half of the body text size.
  'depth-panel-lip': '0.375rem',
  'depth-press-travel': '0.75',
  'depth-latch-travel': '0.5',
  // A fader cap or slider thumb being dragged settles about a third of its wall (fader spec, *Dragging*).
  'depth-drag-travel': '0.33',
  'gutter': '0.75rem',
  'well-inset': '0.75rem',
  // A surface's padding is a value of its own, never the panel radius less the control radius (styling
  // standard, *Shared*). A glass card: about one and a half times the body text size (card spec, *Padding*).
  // An alert, a toast and a table container keep three quarters of it, which leaves their icon plate or their
  // row plate, at the inner radius, concentric with the panel radius.
  'card-padding': '1.5rem',
  'alert-padding': '0.75rem',
  'toast-padding': '0.75rem',
  'table-padding': '0.75rem',
  'scale-glass-press': '0.98',
  'scale-floating-enter': '0.97',

  // System colours for forced colours (accessibility standard, 6): components draw lit, checked and
  // selected states, and the focus ring, in them. Used only inside @media (forced-colors: active).
  'color-forced-highlight': 'Highlight',
  'color-forced-button-face': 'ButtonFace',
  'color-forced-button-text': 'ButtonText',
  'color-forced-canvas': 'Canvas',
  'color-forced-canvas-text': 'CanvasText',
  'color-forced-highlight-text': 'HighlightText',
  'color-forced-gray-text': 'GrayText',

  'border-width-hairline': '0.0625rem',
  'border-width-focus': '0.125rem',
  // The underline under the active tab (visual-language *Shared states*), in the text colour, and a
  // hover card's link underline under the pointer and while its card is open.
  'border-width-underline': '0.125rem',
  'focus-gap': '0.25rem',

  // Control heights (visual-language *Glass register*: a medium control is about 2.5x body text).
  'control-block-size-sm': '2rem',
  'control-block-size-md': '2.5rem',
  'control-block-size-lg': '3rem',
  // The box of a checkbox (and the circle of a radio): a little above the body text height.
  'control-check-size': '1.25rem',
  // The smallest pointer target (WCAG 2.5.8): a control drawn smaller extends its hit area to this.
  'target-size-min': '1.5rem',
  // The corner brackets of a selected option row (visual-language *Option rows*): the length of each arm,
  // about half the body text size. Their thickness is the focus ring's, their colour the lilac text shade.
  'option-row-bracket-size': '0.5rem',
  // Slider (fader spec, *Parts reused by Slider and Progress*): the groove's dark interior, about
  // 0.4x body text inside its edge line, and the thumb, about 1x body text along the groove and 1.5x across.
  'slider-groove-size': '0.375rem',
  'slider-thumb-length': '1rem',
  'slider-thumb-breadth': '1.5rem',
  // Switch (switch spec, *Size*): the track is about 1.5x body text tall (never under the minimum
  // target) and about 1.9x as wide as tall. The inset is about a tenth of the track's height: the
  // gap between the cap and the track's edge, and the bezel's width around the track.
  'switch-track-block-size': '1.5rem',
  'switch-track-inline-size': '2.875rem',
  'switch-inset': '0.125rem',
  // Knob (knob spec, *Sizes* and *Scale*): the cap is about 2.5x (small), 5x (medium) or 7x (large) body
  // text across; the dial around it is 1.4x the cap. The large one anchors a module: with its scale it spans
  // about three fifths of a module some 18x body text wide (visual-language *Scale and fill*). Major ticks
  // are a little thicker than the hairline minors.
  'knob-cap-size-sm': '2.5rem',
  'knob-cap-size-md': '5rem',
  'knob-cap-size-lg': '7rem',
  'knob-tick-width-major': '0.125rem',
  // Lever switch (lever-switch spec, *Size*): the collar is about 1.6x body text across, never under
  // the minimum target. The nut, the lever, the light's gap and the legends' gap are ratios of it.
  'lever-switch-collar-size': '1.625rem',
  // Embossed label (embossed-label spec, *Room on the line* and *Proportions*), in em so the tape follows the
  // surrounding font size. The padding makes the tape about twice the capital height tall and extends each end
  // about one letter beyond the text; the gap, about a quarter of the tape's height, keeps the tape and its
  // contact shadow clear of the lines above and below (and of a second wrapped piece). Letters are spaced a
  // little open, as a label maker spaces them.
  'label-tape-padding-block': '0.12em',
  'label-tape-padding-inline': '0.55em',
  'label-tape-gap': '0.35em',
  'letter-spacing-label-tape': '0.06em',
  // Rack (rack spec, *Visual description* and *Narrow widths*): the gutter between modules, rows and wrapped
  // lines, which is also the tray's padding and the thickness of the rails, is about half the body text size,
  // a role of its own beside the shared gutter. An ear is about 1.5x body text wide, a screw head about 0.6x
  // across. Under the narrow width (about 20x body text, the rack's own width) the ears, their screws and the
  // rails are left out. A module in a Rack.Row never gets narrower than about 12x body text.
  'rack-gutter': '0.5rem',
  'rack-ear-inline-size': '1.5rem',
  'rack-screw-size': '0.625rem',
  'rack-narrow-inline-size': '20rem',
  'rack-module-min-inline-size': '12rem',
  // Avatar (visual-language *Catalogue mapping*: a round inset): small and medium follow the small and
  // medium control heights, so an avatar lines up in a row of buttons; large is for a profile header.
  'avatar-size-sm': 'var(--fader-control-block-size-sm)',
  'avatar-size-md': 'var(--fader-control-block-size-md)',
  'avatar-size-lg': '4rem',
  // Floating layer: the gap between a popup and the control it points at, and how far an arrow
  // sticks out of a popup into that gap (its base is twice as long). The arrow stops short of the control.
  'floating-gap': '0.5rem',
  'floating-arrow-depth': '0.375rem',
  // Tooltip: the longest line before its text wraps, about 40 characters of caption text.
  'tooltip-max-inline-size': '16rem',
  // Dialog: the popup's width, about 60 characters of body text, and the space it always keeps
  // from the viewport's edges (on a small screen it narrows, and long content scrolls inside it).
  'dialog-inline-size': '32rem',
  'dialog-viewport-margin': '1rem',
  // Drawer: a side drawer's width, about 45 characters of body text; the widest a top or bottom
  // drawer grows, centred on a wide screen; and the strip of scrim it always leaves open on the far
  // side, so there is somewhere to tap to close it. The grip on a top or bottom drawer is a short pill.
  'drawer-inline-size': '24rem',
  'drawer-sheet-inline-size': '40rem',
  'drawer-viewport-margin': '3rem',
  'drawer-grip-inline-size': '2.5rem',
  'drawer-grip-block-size': '0.25rem',
  // Fader (fader spec, *States and variants*): the cap, about 2.5x body text across the groove and
  // 1.5x along it (5:3), small about two thirds of that; the travel of the index line, about 12x
  // body text by default and never under 6x; minor scale ticks (majors are twice as long) and the
  // thickness shared by major ticks and the cap's index line.
  'fader-cap-breadth-md': '2.5rem',
  'fader-cap-length-md': '1.5rem',
  'fader-cap-breadth-sm': '1.625rem',
  'fader-cap-length-sm': '1rem',
  'fader-travel': '12rem',
  'fader-travel-min': '6rem',
  'fader-tick-length': '0.375rem',
  'fader-line-width': '0.125rem',
  // Popover: the widest a popover grows before its content wraps, about 40 characters of body text.
  'popover-max-inline-size': '20rem',
  // Hover card: the widest a preview grows, room for an avatar beside about 36 characters of body text.
  'hover-card-max-inline-size': '20rem',
  // The highlighted row of a list or menu (visual-language *Shared states*): a short pill at its
  // leading edge, in the focus ring's main tone, about three quarters of the body text tall.
  'menu-marker-inline-size': '0.1875rem',
  'menu-marker-block-size': '0.75rem',
  // Dropdown menu: the narrowest a menu gets, so a short menu under a small button still reads as a
  // list, about 16 characters of body text.
  'menu-min-inline-size': '10rem',
  // Navigation menu: the width of one column of links in a panel, room for a label and a one-line
  // description of about 30 characters of body text. A two-column panel is twice that plus the gap.
  'navigation-menu-column-inline-size': '15rem',
  // Toast: the width of a toast, about 40 characters of body text, and the space its stack keeps
  // from the viewport's edges (on a small screen it narrows to fit). Expanded, toasts sit a gap
  // apart; collapsed, each toast behind the front one shows a strip of its edge and is drawn a step
  // narrower (a fraction of its width per place in the stack), so the stack reads as a pile.
  'toast-inline-size': '22rem',
  'toast-viewport-margin': '1rem',
  'toast-gap': '0.75rem',
  'toast-peek': '0.625rem',
  'toast-stack-shrink': '0.05',
  // Scroll area (visual-language *Catalogue mapping*: a thin pill thumb). The scrollbar is the strip
  // the pointer can grab along the viewport's edge; the thumb inside it is thinner, centred in it.
  'scroll-area-scrollbar-size': '0.75rem',
  'scroll-area-thumb-size': '0.375rem',
  // How far content fades out at an edge it continues past, so overflow shows on any backdrop
  // even while the scrollbars are hidden. The fade grows with the distance left to scroll, up to this.
  'scroll-area-fade-size': '1.5rem',
  // The opaque stop of a mask gradient: a mask uses only the alpha, so any opaque colour works.
  'color-mask-opaque': '#000',

  'blur-glass-surface': '1.5rem',
  'blur-glass-floating': '2rem',
  'blur-scrim': '0.25rem',

  // Typography roles (visual-language *Typography*); body is the root size. Size and tone carry the
  // hierarchy, not weight: semibold and heavier are kept for what is printed on hardware.
  'font-family-sans': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", "Roboto", sans-serif',
  // The system monospaced stack, for the label role only (no font is bundled).
  'font-family-mono': 'ui-monospace, "SF Mono", "Cascadia Mono", "Segoe UI Mono", "Roboto Mono", "Menlo", "Consolas", "Liberation Mono", monospace',
  // Display on a module panel: brand-sized words, heavy and rare.
  'font-size-display': '3rem',
  // Display on the canvas or on glass, the page headings: a section heading (3 to 4x body) and a hero (up
  // to about 6x), in a regular to medium weight with the display tracking and a line height close to 1.
  'font-size-display-page': '3.5rem',
  'font-size-display-hero': '5.5rem',
  'font-size-legend': '1.375rem',
  'font-size-title': '1.25rem',
  'font-size-body': '1rem',
  'font-size-caption': '0.8125rem',
  // The label role: short machine-like annotations where fixed-width characters help (a counter, an index,
  // a version, and on hardware a unit or a short footer note whose figures line up). Mono, uppercase, open
  // tracking, at most about three words, at 4.5:1, and never under about 0.7x body. Never a heading, a title,
  // an eyebrow, body text, a tag or a badge, the label of a button or a field, navigation or a key's legend.
  'font-size-label': '0.75rem',
  'font-weight-display': '800',
  // Page headings: medium where the system face has one, regular where it does not (it falls back to 400).
  'font-weight-display-page': '500',
  'font-weight-legend': '700',
  // A panel title, on a module.
  'font-weight-title': '600',
  // A title on glass (a card, a dialog, a drawer, a popover, a toast, an alert, a table's caption): the same
  // size as a panel title, in a medium weight.
  'font-weight-title-glass': '500',
  'font-weight-body': '400',
  'font-weight-caption': '400',
  'font-weight-control': '500',
  'font-weight-label': '500',
  // The selected legend printed on an instrument (the rotary selector's), its second cue after the pointer's
  // angle. On glass, selection never changes a label's weight: Tabs and Toggle do not read this.
  'font-weight-control-selected': '650',
  'letter-spacing-large': '-0.02em',
  'letter-spacing-display': '-0.04em',
  'letter-spacing-label': '0.08em',
  'text-transform-label': 'uppercase',

  // Motion (visual-language *Motion*).
  'duration-press': '90ms',
  'duration-hover': '120ms',
  'duration-light-on': '160ms',
  'duration-light-off': '250ms',
  'duration-slide': '160ms',
  'duration-flap': '200ms',
  'duration-enter': '160ms',
  'duration-exit': '100ms',
  'duration-sheet': '200ms',
  'duration-disclosure': '160ms',
  'duration-sweep': '1.5s',
  // A lever switch flipping over centre (lever-switch spec, *Motion*).
  'duration-flip': '140ms',
  // A rotary selector's cap clicking into its next detent, whatever the distance (rotary-selector spec, *Motion*).
  'duration-detent': '120ms',
  // A gauge's needle swinging to a new value, whatever the distance (gauge spec, *Motion*).
  'duration-needle': '250ms',
  // Activity lights (led-activity spec, *Modes*): one blink cycle (on, then off), one pulse cycle (full, low,
  // full) and one chase step (the running light moving on by one light). A burst runs whole cycles (whole passes
  // for a chase, at least one) within duration-led-burst (a pulse first holds full for the light-on fade, so its
  // burst is 4.16 s), then the light holds steady lit. Every burst stays
  // under 5 s (WCAG 2.2.2) and every mode under three flashes a second per light (WCAG 2.3.1): a blink flashes
  // once a second, a pulse never goes dark, and a chase lights each light once a pass, a pass of at least three
  // steps. src/components/Led/activity.test.tsx guards both limits, which the components compute from these.
  'duration-led-blink': '1s',
  'duration-led-pulse': '2s',
  'duration-led-chase-step': '200ms',
  'duration-led-burst': '4s',
  // Quick, with a slight overshoot on the way back up.
  'easing-press': 'cubic-bezier(0.3, 1.25, 0.5, 1)',
  'easing-out': 'cubic-bezier(0, 0, 0.58, 1)',
  // A split-flap digit (visual-language *Motion*): the upper flap's fall accelerates, and the lower
  // flap lands with a slight settle past rest.
  'easing-flap-fall': 'cubic-bezier(0.5, 0, 1, 0.6)',
  'easing-flap-land': 'cubic-bezier(0.2, 1.4, 0.55, 1)',
  // A sprung toggle snapping over centre: slow to start, fast through the middle, a very small bounce on landing.
  'easing-flip': 'cubic-bezier(0.6, 0, 0.35, 1.3)',
  // An instant change at the end of the transition's duration: a pad's legend turns back to cream partway
  // through the afterglow (pad spec, *Motion*).
  'easing-swap': 'steps(1, jump-end)',
  // A pulsing light's swell and settle (led-activity spec, *Pulse*): slow and symmetric, no hold at either end.
  'easing-led-pulse': 'cubic-bezier(0.37, 0, 0.63, 1)',

  'opacity-disabled': '0.55',
  // How much of its surface's muted text colour a skeleton takes: the shape is that text, ghosted.
  // Decision (operator, 2026-12-23, PR #79): not the inset glass tint the visual language names, which
  // turned modules dark in the dark theme (and ink modules pale in light) only because of the placeholder;
  // ghosted muted text keeps a module the same in both themes. On dark glass the shape reads lighter.
  'opacity-skeleton': '0.2',
  // The faint light band that crosses a skeleton while content loads (visual-language *Motion*,
  // Skeleton sweep), blended as soft light so it lightens any surface by a similar, small step.
  // One value for both themes; decorative, so no contrast pair.
  'color-skeleton-sweep': 'rgb(255 255 255 / 50%)',

  // Stacking. Layers inside one control (its own stacking context): wall below face below content.
  'z-control-wall': '-2',
  'z-control-face': '-1',
  // A key with keyboard focus in a key bed: its ring is wider than the gap, so it is drawn above its neighbours.
  'z-key-focus': '1',
  // Inside an interactive card (card spec, *Interactive cards*): the link's hit area covers the card's
  // content, and the controls and instrument modules in the card sit above it.
  'z-card-link': '1',
  'z-card-control': '2',
  // Inside a photo (its own stacking context): the soft shadows under a print's corners sit behind the
  // paper; the tape, and the alt text shown when an image fails, sit in front of the picture and its scanlines.
  'z-photo-shadow': '-1',
  'z-photo-front': '1',
  // Page level: a dialog's scrim sits just below the floating layer.
  'z-scrim': '1000',
  'z-floating': '1001',

  // Accent and status text shades, for pale (cream) and dark (ink) backgrounds. They do not
  // change with the theme because materials do not either; the themed `color-text-<accent>`
  // tokens pick the one that suits the theme's chrome.
  'color-text-lilac-on-light': palette.lilac800,
  'color-text-lilac-on-dark': '#d6bbf5',
  'color-text-orange-on-light': palette.orange800,
  'color-text-orange-on-dark': '#f9a678',
  'color-text-teal-on-light': palette.teal800,
  'color-text-teal-on-dark': '#8fd3c7',
  'color-text-coral-on-light': palette.coral800,
  'color-text-coral-on-dark': '#f4ada3',
  'color-text-success-on-light': '#225c2c',
  'color-text-success-on-dark': '#86dc96',
  'color-text-warning-on-light': '#6e4800',
  'color-text-warning-on-dark': '#f2c25a',
  'color-text-danger-on-light': '#a31c2b',
  'color-text-danger-on-dark': '#ff9ea6',
  // The dark line of a two-tone danger edge (a lever switch's invalid collar, lever-switch spec): a deeper
  // red than the danger text, so that it or the pale danger shade reaches 3:1 on every material,
  // the mid-tone orange, teal and coral faces included, where neither danger text shade does.
  'color-danger-edge-deep': '#881724',

  // Keycap (keycap spec, *Sizes* and *Visual description*): the side of a key's footprint, wall included,
  // about 7x (medium) and 9x (large) the body text size. The footprint is square unless a long label widens
  // it; the face above the wall is then about 1.2 times as wide as tall.
  'key-size-md': '7rem',
  'key-size-lg': '9rem',
  // Keycap's own status light, until Keycap moves onto Led (led spec, *Out of scope*): about a fifth of a
  // medium key's width and very thin. A large key scales both with its side (in the component).
  'led-inline-size': '1.375rem',
  'led-block-size': '0.4375rem',
  // A glyph on a key: about a quarter of a medium face's width, a third of a large one's.
  'key-glyph-size-md': '1.75rem',
  'key-glyph-size-lg': '3rem',
  // The one soft sheen on a key's wall, where the moulded side catches the light: a pale band that fades to
  // nothing on both sides. One value for every material: it is what shows an ink key's wall on a dark surface.
  'color-key-sheen': 'rgb(255 255 255 / 22%)',
  // The dish of a key's face: the hollow is a little darker under its upper edge, and a soft lighter line
  // runs round it, just inside the face's edge. scripts/contrast.ts measures the legend under the shade.
  'color-key-dish': 'rgb(0 0 0 / 5%)',
  'color-key-dish-line': 'rgb(255 255 255 / 30%)',
  // How far inside the face's edge the dish line runs.
  'key-dish-inset': '0.3125rem',
  // Key bed (keycap spec, *Key bed*): the gap between two keys, and between a key and the bed's edge, about
  // a twentieth of a key's side, for medium and for large keys. The bed's radius is the key radius plus it.
  'key-bed-gap': '0.375rem',
  'key-bed-gap-lg': '0.5rem',
  // Led (led spec, *Size*): sized from the surrounding text. Round: about two thirds of the body
  // text across. Pill: about one and a half body text heights long, four times as long as tall.
  'led-round-size': '0.6875em',
  'led-pill-inline-size': '1.5em',
  'led-pill-block-size': '0.375em',
  // LedChase (led-activity spec, *LedChase*): its lights sit about one round light's width apart.
  'led-row-gap': '0.6875em',
  // How much of a lit light's core and halo remains at the bottom of a pulse (led-activity spec, *Pulse*). The
  // lens keeps its full light colour, so the low point stays 3:1 above the unlit lens (scripts/contrast.ts).
  'led-pulse-low': '35%',
  // Pad (pad spec, *Size*): sized from the surrounding text, like Led. The face is about four body text
  // heights on each side and never under 24 by 24 px; the well's gap and the wall are each a twelfth of
  // it (in the component). The legend is bold at caption size, as a ratio of the text around the pad.
  'pad-face-size': '4em',
  'pad-face-min-size': '1.5rem',
  'pad-legend-font-size': '0.8125em',
  // The lit face is a little dimmer towards its corners (pad spec, *States*): this shade lies over the
  // light there. One value for every light and both themes; scripts/contrast.ts measures the corner.
  'color-pad-falloff': 'rgb(0 0 0 / 10%)',
  // A pad's wall: darker than its smoked face in both themes. It was the ink wall until that one became
  // lighter than a pad's face in the dark theme (see the ink material below); the value has not changed.
  'color-pad-wall': palette.ink925,
  // Level meter (level-meter spec, *Visual description*). Bar: a segment is about three times as long
  // across the meter as it is thick; segments are separated by about half their thickness, and by about
  // one and a half thicknesses where the zone changes. The window's margin is one gap and the bezel
  // one thickness (derived in the component). Grille: the distance between hole centres; a hole is half
  // of it across, so holes are as wide as the gaps between them. Compact fits beside a line of body
  // text; the default (instrument) stands beside a fader or knob.
  'level-meter-segment-thickness': '0.375rem',
  'level-meter-segment-length': '1.125rem',
  'level-meter-gap': '0.1875rem',
  'level-meter-zone-gap': '0.5625rem',
  'level-meter-segment-thickness-compact': '0.1875rem',
  'level-meter-segment-length-compact': '0.5625rem',
  'level-meter-gap-compact': '0.125rem',
  'level-meter-zone-gap-compact': '0.3125rem',
  'level-meter-hole-pitch': '0.75rem',
  'level-meter-hole-pitch-compact': '0.5rem',
  // Flip clock (flip-clock spec, *Visual description*). The root's font size (consumers resize the
  // display with `font-size`); a tile is about 1.4em tall and two thirds as wide; the digit printed on
  // it is about 1em tall (0.7 of the tile), so its font size is 1em over the cap height of a sans digit
  // (about 0.73). Spacing, radii, the well's inset and the bezel are ratios of the tile (in the component).
  'flip-clock-font-size': '3rem',
  'flip-clock-tile-block-size': '1.4em',
  'flip-clock-tile-inline-size': '0.95em',
  'flip-clock-glyph-size': '1.375em',
  // The shade a flap takes as it turns away from the light (flip-clock spec, *Motion*). Flaps are ink
  // in both themes, so one value; decorative and only seen mid-flip, so no contrast pair.
  'color-flap-shade': 'rgb(0 0 0 / 55%)',
  // Dot matrix (dot-matrix spec, *Data model*): the distance between pixel centres. A pixel is three
  // quarters of it and the gap a quarter, whole CSS pixels at both sizes. Medium puts a capital (seven
  // rows) at about one and a half to two times body text; large is twice the pitch.
  'dot-matrix-pitch': '0.25rem',
  'dot-matrix-pitch-large': '0.5rem',
  // Gauge (gauge spec, *Sizes* and *Visual description*): the dial is about 5x (small) or 10x (medium)
  // body text across; the bezel, scale and hub are ratios of it (in the component). Major ticks are a little
  // thicker than the hairline minors, at both sizes. The needle is never narrower than about 2 CSS px at its
  // tip and 3 CSS px at the hub, so the small dial's needle stays visible.
  'gauge-dial-size-sm': '5rem',
  'gauge-dial-size-md': '10rem',
  'gauge-tick-width-major': '0.125rem',
  'gauge-needle-width-tip': '0.125rem',
  'gauge-needle-width-hub-min': '0.1875rem',

  // Embossed label (embossed-label spec): plastic label tape is an object, the same in both themes. One tape
  // face per tone, its own role and not the material wall, so the letters' contrast is not tied to a wall:
  // each is deep enough that the pale letters reach 4.5:1 at the sheen, and that the tape reaches 3:1 on the
  // mid-tone faces (orange) where the pale well edge does not. The coral tape is darker and duller than its
  // wall: apart in hue from the orange tape (yellower) and in chroma from the danger reds (far more saturated).
  'color-label-tape-ink': '#1b1b1a',
  'color-label-tape-teal': '#184c43',
  'color-label-tape-coral': '#6c352e',
  'color-label-tape-orange': '#733102',
  'color-label-tape-lilac': '#523582',
  // The soft band where the light catches the tape's satin surface (its lightest point, where the letters'
  // contrast is measured), and the hairline darker edge along the tape's bottom.
  'color-label-tape-sheen': 'rgb(255 255 255 / 10%)',
  'color-label-tape-bottom-edge': 'rgb(0 0 0 / 45%)',
  // The raised letters: pale stretched plastic on every tone, with a faint brighter edge on top of each
  // stroke and a fine dark line under it. The relief is decorative and does not count towards contrast.
  'color-label-letter': '#f3efe5',
  'color-label-letter-highlight': 'rgb(255 255 255 / 30%)',
  'color-label-letter-shadow': 'rgb(0 0 0 / 60%)',
  // The relief lines: thinner than a bold stroke (a hairline at caption size), never wider, so they never
  // touch the next letter. Straight up and down, with the light.
  'text-shadow-label-relief':
    '0 calc(-1 * max(var(--fader-border-width-hairline), 0.04em)) 0 var(--fader-color-label-letter-highlight), 0 max(var(--fader-border-width-hairline), 0.05em) 0 var(--fader-color-label-letter-shadow)',
  // Tube digits (tube-digits spec, *Visual description*). The root's font size (consumers resize the
  // display with `font-size`): the numeral's cell is 1em tall, a tube about 1.6em tall and 0.9em wide
  // (ratios in the component). The wire-like stroke is a fifteenth of the numeral's height but never
  // thinner than 1.5 CSS px; the decimal dot is two and a half times that ratio across but never under 3 CSS px.
  'tube-digits-font-size': '2.5rem',
  'tube-digits-stroke-min': '0.0938rem',
  'tube-digits-dot-min': '0.1875rem',

  // The dish across a fader cap's face: a soft darker band (the cap is cream in both themes).
  'color-cap-dish': 'rgb(90 70 40 / 24%)',

  // Photo (photo spec). Its geometry is a set of ratios of its own width (in the component); a photo
  // that nothing sizes (a flex item without a width) falls back to this width. A tilted print turns by this angle.
  'photo-inline-size': '16rem',
  'photo-tilt': '2deg',
  // Scanlines: the distance between two lines, a sixth of the photo's font size, rounded to whole
  // pixels of this grid so every line and gap renders the same. Each line darkens the picture by about a third.
  'photo-scanline-pitch': '0.1667em',
  'photo-scanline-snap': '1px',
  'color-photo-scanline': 'rgb(0 0 0 / 33%)',
  // A screen with no picture yet (or a failed one): a flat, matte dark tone from the ink family.
  'color-photo-screen-blank': palette.ink850,
  // A screen switching on: the picture opens from a thin bright line to its full height, once.
  'duration-switch-on': '250ms',

  // Flat colour (visual-language *Flat colour*): the surface of a flat colour card, one clean pastel per
  // accent family, and nothing else reads it. `-hover` is the colour a small step towards its text tone, for
  // an interactive card under the pointer; `-text` is near-black and `-text-muted` a deep shade of the
  // family, both at 4.5:1 on the colour and on its hover step. The same in both themes; no neutral, no status.
  'color-flat-orange': palette.orange200,
  'color-flat-orange-hover': palette.orange250,
  'color-flat-orange-text': palette.ink900,
  'color-flat-orange-text-muted': '#6b2c08',
  'color-flat-lilac': palette.lilac150,
  'color-flat-lilac-hover': palette.lilac175,
  'color-flat-lilac-text': palette.ink900,
  'color-flat-lilac-text-muted': '#4b3180',
  'color-flat-teal': palette.teal150,
  'color-flat-teal-hover': palette.teal175,
  'color-flat-teal-text': palette.ink900,
  'color-flat-teal-text-muted': '#17514a',
  'color-flat-coral': palette.coral150,
  'color-flat-coral-hover': palette.coral175,
  'color-flat-coral-text': palette.ink900,
  'color-flat-coral-text-muted': '#6c231a',

  // Texture (styling standard, *Tokens*): the grain, the only one. The token is the pattern itself.
  'texture-grain': grainTexture(),
} as const;

type ThemeTokens = Record<string, string>;

const materialRoles = ['face', 'face-top', 'wall', 'rim', 'text', 'text-muted'] as const;
type MaterialRole = (typeof materialRoles)[number];
type Material = Record<MaterialRole, string>;

/** The six roles of one material family, as `color-<name>-<role>` tokens. */
function material<N extends string>(name: N, values: Material): Record<`color-${N}-${MaterialRole}`, string> {
  return Object.fromEntries(materialRoles.map((role) => [`color-${name}-${role}`, values[role]])) as Record<
    `color-${N}-${MaterialRole}`,
    string
  >;
}

// Materials are objects: they keep their identity in both themes (visual-language *Colour roles*),
// slightly toned down in the dark theme to avoid glare. Ink is a true charcoal, close to black and nearly
// neutral. In the dark theme it is a step lighter, and its wall sits between its face and the canvas: darker
// than the face and still lighter than the near-black canvas and the chassis, so that
// the lower lip of an ink module and the wall of an ink key show there (with the light theme's wall, darker
// than the dark canvas, the slab ended at its face). scripts/contrast.ts guards that step for every material.
const ink: Material = {
  face: palette.ink600,
  'face-top': palette.ink500,
  wall: palette.ink925,
  rim: 'rgb(255 255 255 / 20%)',
  text: palette.cream50,
  'text-muted': '#c2bfb8',
};
const inkDark: Material = {
  ...ink,
  face: palette.ink490,
  'face-top': palette.ink480,
  wall: palette.ink590,
  rim: 'rgb(255 255 255 / 16%)',
};

const cream: Material = {
  face: palette.cream100,
  'face-top': palette.cream50,
  wall: palette.cream400,
  rim: 'rgb(255 255 255 / 85%)',
  text: palette.ink800,
  'text-muted': palette.ink400,
};
const creamDark: Material = {
  ...cream,
  face: palette.cream150,
  'face-top': palette.cream100,
  wall: palette.cream450,
  rim: 'rgb(255 255 255 / 55%)',
};

const orange: Material = {
  face: palette.orange400,
  'face-top': palette.orange300,
  wall: palette.orange700,
  rim: 'rgb(255 226 204 / 75%)',
  text: palette.ink900,
  'text-muted': palette.orange950,
};
const orangeDark: Material = {
  ...orange,
  face: palette.orange450,
  'face-top': palette.orange350,
  wall: palette.orange650,
  rim: 'rgb(255 226 204 / 50%)',
};

const lilac: Material = {
  face: palette.lilac300,
  'face-top': palette.lilac200,
  wall: palette.lilac600,
  rim: 'rgb(255 255 255 / 75%)',
  text: palette.ink900,
  'text-muted': palette.lilac900,
};
const lilacDark: Material = {
  ...lilac,
  face: palette.lilac350,
  'face-top': palette.lilac250,
  wall: palette.lilac650,
  rim: 'rgb(255 255 255 / 50%)',
};

const teal: Material = {
  face: palette.teal300,
  'face-top': palette.teal200,
  wall: palette.teal600,
  rim: 'rgb(255 255 255 / 75%)',
  text: palette.ink900,
  'text-muted': palette.teal950,
};
const tealDark: Material = {
  ...teal,
  face: palette.teal350,
  'face-top': palette.teal250,
  wall: palette.teal650,
  rim: 'rgb(255 255 255 / 50%)',
};

const coral: Material = {
  face: palette.coral300,
  'face-top': palette.coral200,
  wall: palette.coral600,
  rim: 'rgb(255 255 255 / 75%)',
  text: palette.ink900,
  'text-muted': palette.coral950,
};
const coralDark: Material = {
  ...coral,
  face: palette.coral350,
  'face-top': palette.coral250,
  wall: palette.coral650,
  rim: 'rgb(255 255 255 / 50%)',
};

/** Light theme: cream hardware and milky glass on a pale neutral canvas. */
export const light = {
  ...material('cream', cream),
  ...material('ink', ink),
  ...material('orange', orange),
  ...material('lilac', lilac),
  ...material('teal', teal),
  ...material('coral', coral),
  // The default material of neutral instruments: cream in both themes (Decision, operator, 2026-12-28).
  ...material('neutral', cream),

  // The scheme the browser draws native parts in (date and number pickers, autofill, scrollbars).
  'scheme': 'light',

  // Surroundings.
  // A pale stone with no hue, a little darker than a cream panel, so that cream reads as a material.
  'color-canvas': palette.grey150,
  'color-chassis': palette.grey250,
  'color-chassis-rim': palette.grey50,
  'color-well': palette.ink700,
  // The rails and ears of a rack (rack spec): flush chassis, lit by a faint lighter top edge.
  'color-chassis-edge': 'rgb(255 255 255 / 70%)',
  // An engraved line on flush chassis or a module face (visual-language *Flush*): a dark line with a
  // faint light line beside it. Translucent, so it reads on any surface; decorative, so no contrast pair.
  'color-engraved-dark': 'rgb(40 40 38 / 45%)',
  'color-engraved-light': 'rgb(255 255 255 / 45%)',
  // A rack ear's screws (rack spec, *Screws*) are ornaments, and an ornament never has more contrast than the
  // control nearest to it (visual-language *Ornament*). A control keeps at least 3:1 against its panel, so
  // everything drawn of a screw stays under 3:1 against the ear (the chassis), and `bun run contrast` holds it
  // to that ceiling: the head at its rim, its highlight and the groove across it, and the slot at its darkest
  // point, under its own recess shadow and the head's shadow together. So on this pale chassis the slot is a
  // light grey, not a well's near-black, its two shadows are faint ones of its own (the shared sunken and
  // raised shadows would take it past 5:1), and the head is the knob's pale aluminium, already close to the chassis.
  'color-slot': palette.grey400,
  'color-screw-face': '#c4c8cb',
  'color-screw-face-top': '#e6e8e9',
  'color-screw-rim': 'rgb(255 255 255 / 80%)',
  'color-screw-highlight': 'rgb(255 255 255 / 60%)',
  'color-screw-groove': palette.grey500,
  'shadow-screw': '0 0.0625rem 0.125rem rgb(24 24 23 / 14%)',
  'shadow-screw-slot': 'inset 0 0.0625rem 0.1875rem rgb(0 0 0 / 16%)',
  // Pale line around wells, tracks and sockets: the quietest grey that still reaches 3:1 against the dark
  // faces of its theme (here ink; switch spec, *Edge line*), so the fill and the cap are seen before it.
  'color-well-edge': palette.grey500,
  // The thin dark outline of a fader cap or slider thumb (cream in both themes): 3:1 against pale surfaces.
  'color-cap-outline': palette.ink800,
  'color-display-glass': palette.ink950,
  'color-display-cell': '#1c1c1b',
  // The soft reflection band across the upper part of a display's glass (visual-language *Materials*).
  'color-display-reflection': 'rgb(255 255 255 / 6%)',
  'color-scrim': 'rgb(24 24 23 / 40%)',
  // Clear glass (visual-language *Materials*, tube-digits spec): the tube envelope adds no tint of its own,
  // only a faint edge, a brighter rim at the dome and a soft highlight band; the socket is a dark base with
  // a faint highlight along its top edge, and the mesh a grid just lighter than the well. Lit, a warm tint
  // reaches the inner side of the glass. Decorative, except that the numeral keeps 4.5:1 through them.
  'color-clear-glass-edge': 'rgb(255 255 255 / 14%)',
  'color-clear-glass-rim': 'rgb(255 255 255 / 34%)',
  'color-clear-glass-highlight': 'rgb(255 255 255 / 20%)',
  'color-tube-socket': palette.ink800,
  'color-tube-socket-rim': 'rgb(255 255 255 / 26%)',
  'color-tube-mesh': 'rgb(255 240 220 / 9%)',
  'color-tube-glass-tint': 'rgb(255 157 92 / 14%)',
  // The pale, almost yellow-white core along a lit numeral's orange wire (tube-digits spec, *Data model*).
  'color-light-pixel-orange-core': '#ffedd6',

  // Chrome text: on the canvas and on glass. `-current` is the inherited muted role that a
  // card or module resets for what it contains (card spec, *Text roles*).
  'color-text': palette.ink800,
  'color-text-muted': palette.ink450,
  'color-text-muted-current': 'var(--fader-color-text-muted)',
  'color-text-lilac': base['color-text-lilac-on-light'],
  'color-text-orange': base['color-text-orange-on-light'],
  'color-text-teal': base['color-text-teal-on-light'],
  'color-text-coral': base['color-text-coral-on-light'],
  'color-text-success': base['color-text-success-on-light'],
  'color-text-warning': base['color-text-warning-on-light'],
  'color-text-danger': base['color-text-danger-on-light'],

  // Glass: milky tints, whiter as they rise. Each is opaque enough that text keeps 4.5:1
  // over any backdrop; `-opaque` is the same tint over the canvas, for reduced transparency.
  // Decision (PR #17, 2026-12-20): raised sits above floating so a highlighted menu row stays a
  // step up. A raised control's hover is its own step above raised, defined by the Button PR.
  'color-glass-surface': 'rgb(250 250 249 / 86%)',
  'color-glass-inset': 'rgb(237 237 235 / 90%)',
  'color-glass-floating': 'rgb(253 253 252 / 90%)',
  'color-glass-raised': 'rgb(255 255 255 / 88%)',
  'color-glass-surface-opaque': '#f7f7f6',
  'color-glass-inset-opaque': '#ececea',
  'color-glass-floating-opaque': '#fbfbfa',
  'color-glass-raised-opaque': '#fcfcfc',
  // Hover on a raised control: one step above raised.
  'color-glass-raised-hover': 'rgb(255 255 255 / 96%)',
  'color-glass-raised-hover-opaque': '#fefefe',
  'color-glass-rim': 'rgb(255 255 255 / 80%)',
  'color-glass-outline': 'rgb(40 40 38 / 14%)',
  'color-glass-separator': 'rgb(40 40 38 / 16%)',
  // A field's fill (inputs, text areas, select and combobox triggers, OTP cells): a step away from whatever
  // it sits on, towards its edge tone, so the field reads as a filled inset first and an outline second
  // (visual-refresh S8). Greyer than the canvas and than every glass tint here; hover is one step back up.
  'color-glass-field': 'rgb(216 216 214 / 90%)',
  'color-glass-field-hover': 'rgb(226 226 224 / 90%)',
  'color-glass-field-opaque': '#d9d9d7',
  'color-glass-field-hover-opaque': '#e2e2e0',
  // The edge of a glass control (a field, a checkbox, a radio, an on toggle, the current menu item): the
  // quietest grey that still reaches 3:1 against the canvas and the glass tints it sits on, over any backdrop.
  'color-glass-field-edge': '#757473',
  // A scroll area's thumb: 3:1 against the canvas and every glass tint at rest, and the muted text
  // tone (stronger) while the pointer is on its scrollbar or drags it.
  'color-scroll-thumb': palette.grey600,
  'color-scroll-thumb-active': palette.ink450,

  // The primary action's solid fill (and a checked checkbox or radio).
  'color-contrast-fill': palette.ink800,
  'color-contrast-text': palette.cream50,
  // Hover and pressed move the fill towards the canvas.
  'color-contrast-fill-hover': '#2c2b2a',
  'color-contrast-fill-pressed': '#3a3938',

  // Tinted plates: glass with a little colour, text in that colour's shade.
  'color-plate-lilac': 'rgb(236 224 250 / 92%)',
  'color-plate-lilac-text': base['color-text-lilac-on-light'],
  'color-plate-teal': 'rgb(218 240 235 / 92%)',
  'color-plate-teal-text': base['color-text-teal-on-light'],
  'color-plate-coral': 'rgb(252 226 220 / 92%)',
  'color-plate-coral-text': base['color-text-coral-on-light'],
  'color-plate-orange': 'rgb(252 228 210 / 92%)',
  'color-plate-orange-text': base['color-text-orange-on-light'],
  'color-plate-success': 'rgb(224 242 225 / 92%)',
  'color-plate-success-text': base['color-text-success-on-light'],
  'color-plate-warning': 'rgb(251 238 205 / 92%)',
  'color-plate-warning-text': base['color-text-warning-on-light'],
  'color-plate-danger': 'rgb(252 228 226 / 92%)',
  'color-plate-danger-text': base['color-text-danger-on-light'],
  'color-plate-danger-hover': 'rgb(250 214 211 / 94%)',

  // Emitted light, and the unlit lens (opaque, led spec) with its dark rim.
  'color-light-on': palette.amber200,
  'color-light-pixel-yellow': palette.amber300,
  'color-light-pixel-orange': '#ff9d5c',
  'color-light-pixel-lilac': '#dcc4f8',
  // A grille hole on the edge of the lit disc (level-meter spec): the yellow pixel at half brightness,
  // half way to the unlit lens, still 3:1 against an unlit hole.
  'color-light-pixel-yellow-half': '#998953',
  'color-light-success': palette.green400,
  'color-light-warning': palette.amber500,
  'color-light-danger': palette.red400,
  'color-lens': '#302f2e',
  // Dark perimeter so a light keeps 3:1 against pale faces (WCAG 1.4.11).
  'color-lens-rim': palette.ink800,
  // The domed lens's soft highlight (upper part, both states), and the paler core of a lit light.
  'color-lens-highlight': 'rgb(255 255 255 / 8%)',
  'color-light-core': 'rgb(255 255 255 / 60%)',
  // A pad's smoked face on hover (pad spec, *States*): its top rim strengthens (at rest it is the ink rim).
  'color-pad-rim-hover': 'rgb(255 255 255 / 36%)',

  // The knob's aluminium cap (knob spec, *Finish*): an object, the same in both themes except its
  // brushed highlight, which dims slightly in the dark theme. The pointer is ink on the face.
  'color-aluminium-face': '#c4c8cb',
  'color-aluminium-face-top': '#e6e8e9',
  'color-aluminium-wall': '#989da2',
  'color-aluminium-rim': 'rgb(255 255 255 / 80%)',
  'color-aluminium-brush': 'rgb(80 86 92 / 8%)',
  'color-aluminium-knurl': 'rgb(40 44 48 / 40%)',
  'color-aluminium-highlight': 'rgb(255 255 255 / 60%)',
  'color-aluminium-highlight-hover': 'rgb(255 255 255 / 85%)',
  'color-aluminium-pointer': palette.ink800,
  // The knob's dark finish (knob spec, *Finish*): a near-black neutral metal, nearly matte, with the same
  // brushing and knurl under a much dimmer highlight, and a pointer in the palest cream. An object, the same
  // in both themes except its highlight. Its ridges and brushing are lighter than the metal, where the
  // aluminium's are darker.
  'color-dark-metal-face': '#2b2c2e',
  'color-dark-metal-face-top': '#424446',
  'color-dark-metal-wall': '#161617',
  'color-dark-metal-rim': 'rgb(255 255 255 / 24%)',
  'color-dark-metal-brush': 'rgb(255 255 255 / 4%)',
  'color-dark-metal-knurl': 'rgb(255 255 255 / 14%)',
  'color-dark-metal-highlight': 'rgb(255 255 255 / 9%)',
  'color-dark-metal-highlight-hover': 'rgb(255 255 255 / 15%)',
  'color-dark-metal-pointer': palette.cream50,

  // A gauge (gauge spec): the needle is the orange material, single-tone, in the role that reaches 3:1
  // on the dial, which is cream in both themes: the orange wall (the face would fall under 3:1). The clear
  // cover glass adds no tint: a soft highlight across its upper part and a faint rim just inside the bezel.
  'color-gauge-needle': orange.wall,
  'color-cover-glass-highlight': 'rgb(255 255 255 / 22%)',
  'color-cover-glass-rim': 'rgb(255 255 255 / 70%)',

  // Photo's print (photo spec, *Print*): off-white paper (an object, toned down in the dark theme), its
  // faint darker outline against pale surfaces, the blank window of a print with no picture yet (a
  // shade darker), the hairline around the window, the translucent warm tape, and the paper's shadow:
  // soft and straight down, a little longer under the bottom corners (the corner shadow).
  'color-paper-face': '#f9f7f1',
  'color-paper-blank': '#e8e4da',
  'color-paper-edge': 'rgb(40 40 38 / 22%)',
  'color-paper-window-edge': 'rgb(24 24 23 / 30%)',
  'color-tape': 'rgb(226 214 176 / 60%)',
  'shadow-paper': '0 0.125rem 0.375rem rgb(24 24 23 / 20%), 0 0.0625rem 0.125rem rgb(24 24 23 / 16%)',
  'shadow-paper-corner': '0 0.375rem 0.5rem rgb(24 24 23 / 26%)',

  // Focus: a deep violet ring with a thin pale edge outside it. A shade deeper than the lilac text, so the
  // ring keeps 3:1 on the orange face under the grain's darkest speck (the edge tone falls short there).
  'color-focus': palette.lilac850,
  'color-focus-edge': palette.cream50,

  // Shadows by elevation level (visual-language *Elevation levels*), one light from above.
  'shadow-sunken-deep':
    'inset 0 0.25rem 0.5rem rgb(0 0 0 / 50%), inset 0 0.0625rem 0.125rem rgb(0 0 0 / 55%), 0 0.0625rem 0 rgb(255 255 255 / 60%)',
  'shadow-sunken': 'inset 0 0.125rem 0.25rem rgb(0 0 0 / 38%)',
  'shadow-raised-low': '0 0.125rem 0.25rem rgb(24 24 23 / 30%), 0 0.0625rem 0.0625rem rgb(24 24 23 / 22%)',
  'shadow-raised-low-pressed': '0 0.0625rem 0.0625rem rgb(24 24 23 / 24%)',
  'shadow-raised-low-latched': '0 0.0625rem 0.125rem rgb(24 24 23 / 26%)',
  'shadow-raised-high': '0 0.75rem 1.25rem -0.5rem rgb(24 24 23 / 35%), 0 0.125rem 0.25rem rgb(24 24 23 / 18%)',
  'shadow-raised-high-pressed': '0 0.25rem 0.5rem -0.25rem rgb(24 24 23 / 30%)',
  'shadow-raised-high-latched': '0 0.5rem 0.875rem -0.375rem rgb(24 24 23 / 32%), 0 0.0625rem 0.1875rem rgb(24 24 23 / 16%)',
  'shadow-panel': '0 0.375rem 0.75rem -0.25rem rgb(24 24 23 / 28%), 0 0.0625rem 0.125rem rgb(24 24 23 / 14%)',
  // A rack's tray, a shallow recess in the chassis (rack spec, *Tray*): a soft shadow under its top inner
  // edge and a faint highlight on its bottom lip.
  'shadow-chassis-tray': 'inset 0 0.25rem 0.375rem -0.125rem rgb(24 24 23 / 32%), inset 0 -0.0625rem 0 rgb(255 255 255 / 60%)',
  'shadow-floating': '0 1.5rem 3rem -0.75rem rgb(24 24 23 / 28%)',
  // The halo of a lit element, in its own colour: set `color` to the light, then use this shadow.
  // It starts with an empty inset so it lines up with shadow-lens and the halo fades, not snaps.
  'shadow-glow':
    'inset 0 0 0 transparent, 0 0 0.25rem currentcolor, 0 0 0.75rem color-mix(in srgb, currentcolor 55%, transparent)',
  'shadow-lens': 'inset 0 0.0625rem 0.125rem rgb(0 0 0 / 50%)',
  // A lit Led: the lens's recess shadow kept under its top edge, then the halo (led spec, *Socket*).
  'shadow-glow-lens':
    'inset 0 0.0625rem 0.125rem rgb(0 0 0 / 50%), 0 0 0.25rem currentcolor, 0 0 0.75rem color-mix(in srgb, currentcolor 55%, transparent)',
  // A lit dot-matrix pixel (dot-matrix spec, *Visual description*): a short halo in em, so it scales
  // with the pixel (the pixel sets its font-size to its own size). It bleeds into the gaps around it.
  'shadow-glow-pixel': '0 0 0.5em currentcolor, 0 0 1.25em color-mix(in srgb, currentcolor 35%, transparent)',
  // A lit tube's glass (tube-digits spec, *Glow*): the warm tint on its inner side, in em so it scales.
  'shadow-tube-glass-lit': 'inset 0 0 0.3em var(--fader-color-tube-glass-tint)',
  // A lit numeral's glow, in its own colour (set `color`): a filter, so it follows the wire's outline,
  // spreading about one stroke width on each side; stronger in the dark theme (visual-language *Light*).
  'drop-shadow-glow-tube': 'drop-shadow(0 0 0.025em currentcolor) drop-shadow(0 0 0.07em color-mix(in srgb, currentcolor 55%, transparent))',
  // A pad's halo (pad spec, *Light*): shadow-glow in em, so it scales with the pad (sized from its font
  // size) and stays within about a quarter of the face beyond the well at every size.
  // A pad's halo (pad spec, *Light*): shadow-glow's halo in em, so it scales with the pad (sized from its
  // font size) and stays within about a quarter of the face beyond the well at every size. The halo fades
  // by opacity, so it needs no leading empty layer to line up with another shadow.
  'shadow-glow-pad':
    '0 0 0.25em currentcolor, 0 0 0.75em color-mix(in srgb, currentcolor 55%, transparent)',
  // The short shadow of a lever switch's lever, straight down (lever-switch spec, *Depth*). A filter
  // function, so it follows the lever's outline; it tightens while the lever is pressed.
  'drop-shadow-lever': 'drop-shadow(0 0.125rem 0.0625rem rgb(24 24 23 / 40%))',
  'drop-shadow-lever-pressed': 'drop-shadow(0 0.0625rem 0.0625rem rgb(24 24 23 / 35%))',
  // The very short, tight contact shadow under a strip of label tape (embossed-label spec, *Depth*): it lies
  // flat, so only its thinness shows.
  'shadow-label-tape': '0 0.0625rem 0.0625rem rgb(24 24 23 / 35%)',
  // A gauge's needle floating just above its dial: a short, soft shadow straight down (gauge spec, *Light*).
  'drop-shadow-gauge-needle': 'drop-shadow(0 0.0625rem 0.0625rem rgb(24 24 23 / 30%))',
  // The focus ring's second tone: fills the gap and a hairline outside the ring (the ring itself
  // is the outline). Its spread is computed from the ring's tokens where the theme is declared, so
  // they move together when overridden there; an override of focus-gap or border-width-focus
  // further down the page must restate this token too.
  'shadow-focus-edge':
    '0 0 0 calc(var(--fader-focus-gap) + var(--fader-border-width-focus) + var(--fader-border-width-hairline)) var(--fader-color-focus-edge)',
} as const satisfies ThemeTokens;

/** Dark theme: same names as light, so every component works in both. */
export const dark = {
  ...material('cream', creamDark),
  ...material('ink', inkDark),
  ...material('orange', orangeDark),
  ...material('lilac', lilacDark),
  ...material('teal', tealDark),
  ...material('coral', coralDark),
  // The default material of neutral instruments: cream, as in the light theme (ink is chosen with a tone).
  ...material('neutral', creamDark),

  'scheme': 'dark',

  // A near-black with no hue: the objects on it carry all the colour.
  'color-canvas': '#121212',
  'color-chassis': palette.ink950,
  'color-chassis-rim': '#282828',
  'color-well': palette.ink800,
  'color-chassis-edge': 'rgb(255 255 255 / 9%)',
  'color-engraved-dark': 'rgb(0 0 0 / 70%)',
  'color-engraved-light': 'rgb(255 255 255 / 8%)',
  // The slot is nearly the chassis, and shadows on it cannot be seen. The screw's metal is toned down towards
  // the dark chassis, so the head stays under 3:1 against the ear at its brightest point, the rim over the
  // highlight: pale aluminium was the loudest mark on a dark rack.
  'color-slot': palette.ink800,
  'color-screw-face': '#303236',
  'color-screw-face-top': '#3e4145',
  'color-screw-rim': 'rgb(255 255 255 / 7%)',
  'color-screw-highlight': 'rgb(255 255 255 / 7%)',
  'color-screw-groove': palette.ink800,
  'shadow-screw': '0 0.0625rem 0.125rem rgb(0 0 0 / 55%)',
  'shadow-screw-slot': 'inset 0 0.125rem 0.25rem rgb(0 0 0 / 55%)',
  // The quietest grey that still reaches 3:1 against this theme's dark faces (the lightest is raised glass
  // under the pointer over a white backdrop).
  'color-well-edge': palette.grey450,
  // The thin dark outline of a fader cap or slider thumb (cream in both themes): 3:1 against pale surfaces.
  'color-cap-outline': palette.ink800,
  'color-display-glass': palette.ink950,
  'color-display-cell': '#1c1c1b',
  // The soft reflection band across the upper part of a display's glass (visual-language *Materials*).
  'color-display-reflection': 'rgb(255 255 255 / 6%)',
  'color-scrim': 'rgb(0 0 0 / 55%)',
  // Clear glass (visual-language *Materials*, tube-digits spec): the tube envelope adds no tint of its own,
  // only a faint edge, a brighter rim at the dome and a soft highlight band; the socket is a dark base with
  // a faint highlight along its top edge, and the mesh a grid just lighter than the well. Lit, a warm tint
  // reaches the inner side of the glass. Decorative, except that the numeral keeps 4.5:1 through them.
  'color-clear-glass-edge': 'rgb(255 255 255 / 12%)',
  'color-clear-glass-rim': 'rgb(255 255 255 / 30%)',
  'color-clear-glass-highlight': 'rgb(255 255 255 / 16%)',
  'color-tube-socket': palette.ink800,
  'color-tube-socket-rim': 'rgb(255 255 255 / 22%)',
  'color-tube-mesh': 'rgb(255 240 220 / 9%)',
  'color-tube-glass-tint': 'rgb(255 157 92 / 20%)',
  // The pale, almost yellow-white core along a lit numeral's orange wire (tube-digits spec, *Data model*).
  'color-light-pixel-orange-core': '#ffedd6',

  'color-text': '#f4f3f1',
  'color-text-muted': palette.grey350,
  'color-text-muted-current': 'var(--fader-color-text-muted)',
  'color-text-lilac': base['color-text-lilac-on-dark'],
  'color-text-orange': base['color-text-orange-on-dark'],
  'color-text-teal': base['color-text-teal-on-dark'],
  'color-text-coral': base['color-text-coral-on-dark'],
  'color-text-success': base['color-text-success-on-dark'],
  'color-text-warning': base['color-text-warning-on-dark'],
  'color-text-danger': base['color-text-danger-on-dark'],

  // Smoked tints, lighter as they rise.
  'color-glass-surface': 'rgb(29 29 29 / 88%)',
  'color-glass-inset': 'rgb(13 13 13 / 88%)',
  'color-glass-floating': 'rgb(38 38 38 / 92%)',
  'color-glass-raised': 'rgb(51 51 51 / 94%)',
  'color-glass-surface-opaque': '#1c1c1c',
  'color-glass-inset-opaque': '#0e0e0e',
  'color-glass-floating-opaque': '#242424',
  'color-glass-raised-opaque': '#313131',
  // One step lighter than raised, and a little more opaque: over the brightest backdrop it is no lighter
  // than raised glass at rest, so an edge that reaches 3:1 on a raised surface keeps it under the pointer.
  'color-glass-raised-hover': 'rgb(61 61 61 / 99%)',
  'color-glass-raised-hover-opaque': '#3d3d3d',
  'color-glass-rim': 'rgb(255 255 255 / 12%)',
  'color-glass-outline': 'rgb(0 0 0 / 0%)',
  'color-glass-separator': 'rgb(255 255 255 / 12%)',
  // A field's fill: lighter than the canvas and than the surface and floating tints, towards its edge tone.
  'color-glass-field': 'rgb(48 48 48 / 92%)',
  'color-glass-field-hover': 'rgb(58 58 58 / 94%)',
  'color-glass-field-opaque': '#2e2e2e',
  'color-glass-field-hover-opaque': '#383838',
  // The quietest grey that still reaches 3:1 against this theme's canvas and every glass tint, over any
  // backdrop. Raised glass over a bright backdrop is the lightest of them, and sets the value.
  'color-glass-field-edge': '#8c8b8a',
  'color-scroll-thumb': palette.grey450,
  'color-scroll-thumb-active': palette.grey350,

  'color-contrast-fill': palette.cream100,
  'color-contrast-text': palette.ink800,
  'color-contrast-fill-hover': '#e6e0d3',
  'color-contrast-fill-pressed': '#d6cfc0',

  'color-plate-lilac': 'rgb(50 38 70 / 92%)',
  'color-plate-lilac-text': base['color-text-lilac-on-dark'],
  'color-plate-teal': 'rgb(22 50 46 / 92%)',
  'color-plate-teal-text': base['color-text-teal-on-dark'],
  'color-plate-coral': 'rgb(66 32 28 / 92%)',
  'color-plate-coral-text': base['color-text-coral-on-dark'],
  'color-plate-orange': 'rgb(66 38 20 / 92%)',
  'color-plate-orange-text': base['color-text-orange-on-dark'],
  'color-plate-success': 'rgb(28 50 33 / 92%)',
  'color-plate-success-text': base['color-text-success-on-dark'],
  'color-plate-warning': 'rgb(56 43 16 / 92%)',
  'color-plate-warning-text': base['color-text-warning-on-dark'],
  'color-plate-danger': 'rgb(64 25 28 / 92%)',
  'color-plate-danger-text': base['color-text-danger-on-dark'],
  'color-plate-danger-hover': 'rgb(84 30 35 / 94%)',

  'color-light-on': palette.amber300,
  'color-light-pixel-yellow': palette.amber300,
  'color-light-pixel-orange': '#ff9d5c',
  'color-light-pixel-lilac': '#dcc4f8',
  'color-light-pixel-yellow-half': '#8f7f4b',
  'color-light-success': palette.green400,
  'color-light-warning': palette.amber500,
  'color-light-danger': palette.red400,
  'color-lens': '#1d1d1c',
  'color-lens-rim': palette.ink800,
  // The domed lens's soft highlight (upper part, both states), and the paler core of a lit light.
  'color-lens-highlight': 'rgb(255 255 255 / 8%)',
  'color-light-core': 'rgb(255 255 255 / 60%)',
  'color-pad-rim-hover': 'rgb(255 255 255 / 28%)',

  // The knob's aluminium cap: as in the light theme, with a dimmer brushed highlight.
  'color-aluminium-face': '#c4c8cb',
  'color-aluminium-face-top': '#e6e8e9',
  'color-aluminium-wall': '#989da2',
  'color-aluminium-rim': 'rgb(255 255 255 / 80%)',
  'color-aluminium-brush': 'rgb(80 86 92 / 8%)',
  'color-aluminium-knurl': 'rgb(40 44 48 / 40%)',
  'color-aluminium-highlight': 'rgb(255 255 255 / 45%)',
  'color-aluminium-highlight-hover': 'rgb(255 255 255 / 65%)',
  'color-aluminium-pointer': palette.ink800,
  // The knob's dark finish: as in the light theme, with a dimmer highlight.
  'color-dark-metal-face': '#2b2c2e',
  'color-dark-metal-face-top': '#424446',
  'color-dark-metal-wall': '#161617',
  'color-dark-metal-rim': 'rgb(255 255 255 / 24%)',
  'color-dark-metal-brush': 'rgb(255 255 255 / 4%)',
  'color-dark-metal-knurl': 'rgb(255 255 255 / 14%)',
  'color-dark-metal-highlight': 'rgb(255 255 255 / 7%)',
  'color-dark-metal-highlight-hover': 'rgb(255 255 255 / 12%)',
  'color-dark-metal-pointer': palette.cream50,

  // A gauge: the orange wall on the cream dial, as in the light theme; the cover glass highlight is dimmer.
  'color-gauge-needle': orangeDark.wall,
  'color-cover-glass-highlight': 'rgb(255 255 255 / 6%)',
  'color-cover-glass-rim': 'rgb(255 255 255 / 22%)',

  // Photo's print: the paper toned down so a print does not glare on a dark canvas; a deeper, shorter shadow.
  'color-paper-face': '#e4e0d6',
  'color-paper-blank': '#cfcabe',
  'color-paper-edge': 'rgb(0 0 0 / 35%)',
  'color-paper-window-edge': 'rgb(24 24 23 / 34%)',
  'color-tape': 'rgb(214 204 172 / 55%)',
  'shadow-paper': '0 0.125rem 0.25rem rgb(0 0 0 / 55%), 0 0.0625rem 0.0625rem rgb(0 0 0 / 45%)',
  'shadow-paper-corner': '0 0.25rem 0.375rem rgb(0 0 0 / 60%)',

  // The reverse of the light theme: a pale lilac ring with a dark edge.
  'color-focus': palette.lilac300,
  'color-focus-edge': palette.ink900,

  'shadow-sunken-deep':
    'inset 0 0.25rem 0.5rem rgb(0 0 0 / 70%), inset 0 0.0625rem 0.125rem rgb(0 0 0 / 70%), 0 0.0625rem 0 rgb(255 255 255 / 14%)',
  'shadow-sunken': 'inset 0 0.125rem 0.25rem rgb(0 0 0 / 55%)',
  'shadow-raised-low': '0 0.125rem 0.25rem rgb(0 0 0 / 55%), 0 0.0625rem 0.0625rem rgb(0 0 0 / 40%)',
  'shadow-raised-low-pressed': '0 0.0625rem 0.0625rem rgb(0 0 0 / 45%)',
  'shadow-raised-low-latched': '0 0.0625rem 0.125rem rgb(0 0 0 / 50%)',
  'shadow-raised-high': '0 0.75rem 1.5rem -0.5rem rgb(0 0 0 / 70%), 0 0.125rem 0.25rem rgb(0 0 0 / 50%)',
  'shadow-raised-high-pressed': '0 0.25rem 0.5rem -0.25rem rgb(0 0 0 / 60%)',
  'shadow-raised-high-latched': '0 0.5rem 1rem -0.375rem rgb(0 0 0 / 65%), 0 0.0625rem 0.1875rem rgb(0 0 0 / 45%)',
  'shadow-panel': '0 0.375rem 0.875rem -0.25rem rgb(0 0 0 / 60%), 0 0.0625rem 0.125rem rgb(0 0 0 / 40%)',
  'shadow-chassis-tray': 'inset 0 0.25rem 0.375rem -0.125rem rgb(0 0 0 / 70%), inset 0 -0.0625rem 0 rgb(255 255 255 / 7%)',
  'shadow-floating': '0 1.5rem 3rem -0.75rem rgb(0 0 0 / 65%)',
  'shadow-glow':
    'inset 0 0 0 transparent, 0 0 0.25rem currentcolor, 0 0 0.875rem color-mix(in srgb, currentcolor 65%, transparent)',
  'shadow-lens': 'inset 0 0.0625rem 0.125rem rgb(0 0 0 / 70%)',
  'shadow-glow-lens':
    'inset 0 0.0625rem 0.125rem rgb(0 0 0 / 70%), 0 0 0.25rem currentcolor, 0 0 0.875rem color-mix(in srgb, currentcolor 65%, transparent)',
  'shadow-glow-pixel': '0 0 0.5em currentcolor, 0 0 1.5em color-mix(in srgb, currentcolor 50%, transparent)',
  'shadow-tube-glass-lit': 'inset 0 0 0.3em var(--fader-color-tube-glass-tint)',
  'drop-shadow-glow-tube': 'drop-shadow(0 0 0.03em currentcolor) drop-shadow(0 0 0.08em color-mix(in srgb, currentcolor 70%, transparent))',
  'shadow-glow-pad':
    '0 0 0.25em currentcolor, 0 0 0.875em color-mix(in srgb, currentcolor 65%, transparent)',
  'drop-shadow-lever': 'drop-shadow(0 0.125rem 0.0625rem rgb(0 0 0 / 65%))',
  'drop-shadow-lever-pressed': 'drop-shadow(0 0.0625rem 0.0625rem rgb(0 0 0 / 55%))',
  // A little deeper than in the light theme.
  'shadow-label-tape': '0 0.0625rem 0.125rem rgb(0 0 0 / 65%)',
  'drop-shadow-gauge-needle': 'drop-shadow(0 0.125rem 0.125rem rgb(0 0 0 / 55%))',
  'shadow-focus-edge':
    '0 0 0 calc(var(--fader-focus-gap) + var(--fader-border-width-focus) + var(--fader-border-width-hairline)) var(--fader-color-focus-edge)',
} as const satisfies Record<keyof typeof light, string>;

export type BaseToken = keyof typeof base;
export type ThemeToken = keyof typeof light;
export type Token = BaseToken | ThemeToken;

/** `var(--fader-<name>)` for a known token, typed so a typo fails the typecheck. */
export function tokenVar(name: Token): string {
  return `var(--fader-${name})`;
}
