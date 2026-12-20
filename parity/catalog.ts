/**
 * The parity target: what fader-ui must cover.
 *
 * - `shadcn`: the component catalogue of shadcn/ui (names taken from its public registry index,
 *   2026-12-18). Only the catalogue is a target: our APIs, names and code are our own, and no
 *   shadcn source is read (docs/standards/clean-room.md).
 * - `fader`: hardware-inspired components of our own, specified in docs/specs/.
 *
 * `bun run parity` derives each item's status from the source tree and writes docs/parity.md.
 * Edit this file to add, re-rank or re-map items; never edit docs/parity.md by hand.
 */

export type Source = 'shadcn' | 'fader';
/** 1 = foundation, needed first; 4 = nice to have. */
export type Priority = 1 | 2 | 3 | 4;
/** Agent effort: S under ~1 h, M a few hours, L a day or more (recalibrate from merged PRs). */
export type Size = 'S' | 'M' | 'L';

export interface CatalogItem {
  /** Kebab-case id, unique. For shadcn items it is the catalogue name. */
  id: string;
  /** Our exported component name, and its folder: src/components/<component>/. */
  component: string;
  source: Source;
  /** Other catalogue names this component also covers. */
  alsoCovers?: string[];
  group: 'actions' | 'inputs' | 'hardware' | 'display' | 'feedback' | 'overlays' | 'navigation' | 'layout' | 'data' | 'chat' | 'utilities';
  /** Base UI module it builds on (`@base-ui/react/<base>`), or `custom`. */
  base: string;
  priority: Priority;
  size: Size;
  /** Needs a design spec in docs/specs/<id>.md before implementation (Observer step). */
  needsSpec?: boolean;
  note?: string;
}

export const catalog: CatalogItem[] = [
  // ---- fader: hardware-inspired components ----
  { id: 'keycap', component: 'Keycap', source: 'fader', group: 'hardware', base: 'toggle', priority: 1, size: 'M', needsSpec: true, note: 'Pilot component. Mechanical key with a status LED.' },
  { id: 'led', component: 'Led', source: 'fader', group: 'hardware', base: 'custom', priority: 1, size: 'S', needsSpec: true, note: 'Standalone status light; reused by Keycap and Switch.' },
  { id: 'knob', component: 'Knob', source: 'fader', group: 'hardware', base: 'slider', priority: 1, size: 'L', needsSpec: true, note: 'Rotary control with a tick scale; linear drag and keyboard input.' },
  { id: 'fader', component: 'Fader', source: 'fader', group: 'hardware', base: 'slider', priority: 1, size: 'M', needsSpec: true, note: 'Vertical channel fader with a scale.' },
  { id: 'level-meter', component: 'LevelMeter', source: 'fader', group: 'hardware', base: 'meter', priority: 2, size: 'M', needsSpec: true, note: 'Segmented level meter and dotted speaker-grille display.' },
  { id: 'flip-clock', component: 'FlipClock', source: 'fader', group: 'hardware', base: 'custom', priority: 2, size: 'L', needsSpec: true, note: 'Split-flap digits for times and counters; reduced-motion fallback.' },
  { id: 'dot-matrix', component: 'DotMatrix', source: 'fader', group: 'hardware', base: 'custom', priority: 2, size: 'L', needsSpec: true, note: 'Dot-matrix screen that renders glyphs and pixel art.' },
  // Operator decision 2026-12-21: more instruments in the same family (docs/specs/visual-language.md, *Two registers*).
  { id: 'lever-switch', component: 'LeverSwitch', source: 'fader', group: 'hardware', base: 'switch', priority: 3, size: 'M', needsSpec: true, note: 'Metal toggle lever that flips up and down on a panel; an on/off setting like Switch.' },
  { id: 'rotary-selector', component: 'RotarySelector', source: 'fader', group: 'hardware', base: 'radio-group', priority: 3, size: 'M', needsSpec: true, note: 'Rotary switch that clicks between labelled positions; one choice of a few. Shares the Knob cap.' },
  { id: 'pad', component: 'Pad', source: 'fader', group: 'hardware', base: 'toggle', priority: 3, size: 'M', needsSpec: true, note: 'Square backlit pad that lights when struck; momentary or latching.' },
  { id: 'gauge', component: 'Gauge', source: 'fader', group: 'hardware', base: 'meter', priority: 3, size: 'M', needsSpec: true, note: 'Analogue dial with a needle over a printed scale, under glass.' },
  { id: 'tube-digits', component: 'TubeDigits', source: 'fader', group: 'hardware', base: 'custom', priority: 3, size: 'M', needsSpec: true, note: 'Numerals that glow inside clear glass tubes, one tube per digit.' },
  { id: 'photo', component: 'Photo', source: 'fader', group: 'display', base: 'custom', priority: 3, size: 'M', needsSpec: true, note: 'An image as a physical object: a print with a white paper border and a strip of tape, or a screen with horizontal scanlines.' },
  { id: 'embossed-label', component: 'EmbossedLabel', source: 'fader', group: 'hardware', base: 'custom', priority: 3, size: 'S', needsSpec: true, note: 'Strip of plastic label tape with raised letters, stuck on a module.' },
  { id: 'rack', component: 'Rack', source: 'fader', group: 'layout', base: 'custom', priority: 3, size: 'M', needsSpec: true, note: 'The chassis as a component: module panels stacked in a frame with rack ears and screws.' },
  { id: 'channel-strip', component: 'ChannelStrip', source: 'fader', group: 'hardware', base: 'custom', priority: 3, size: 'M', needsSpec: true, note: 'Mixing-desk channel: a tall module that lays out knobs, a fader, a level meter, keys and LEDs.' },
  { id: 'led-activity', component: 'LedActivity', source: 'fader', group: 'hardware', base: 'custom', priority: 4, size: 'M', needsSpec: true, note: 'Blinking, pulsing and chasing activity lights for Led; WCAG 2.2.2, 2.3.1 and reduced motion. Its spec may rename it or fold it into Led.' },

  // ---- shadcn catalogue: actions ----
  { id: 'button', component: 'Button', source: 'shadcn', group: 'actions', base: 'button', priority: 1, size: 'M' },
  { id: 'button-group', component: 'ButtonGroup', source: 'shadcn', group: 'actions', base: 'toolbar', priority: 2, size: 'S' },
  { id: 'toggle', component: 'Toggle', source: 'shadcn', group: 'actions', base: 'toggle', priority: 1, size: 'S' },
  { id: 'toggle-group', component: 'ToggleGroup', source: 'shadcn', group: 'actions', base: 'toggle-group', priority: 2, size: 'S' },

  // ---- inputs ----
  { id: 'input', component: 'Input', source: 'shadcn', group: 'inputs', base: 'input', priority: 1, size: 'S' },
  { id: 'textarea', component: 'Textarea', source: 'shadcn', group: 'inputs', base: 'custom', priority: 2, size: 'S' },
  { id: 'input-group', component: 'InputGroup', source: 'shadcn', group: 'inputs', base: 'custom', priority: 2, size: 'M' },
  { id: 'input-otp', component: 'OtpInput', source: 'shadcn', group: 'inputs', base: 'otp-field', priority: 3, size: 'M' },
  { id: 'label', component: 'Label', source: 'shadcn', group: 'inputs', base: 'custom', priority: 1, size: 'S', note: 'Native label; Base UI has no label part outside a field. Inside one: `<Field.Label render={<Label />}>`.' },
  { id: 'field', component: 'Field', source: 'shadcn', group: 'inputs', base: 'field', priority: 2, size: 'M' },
  { id: 'form', component: 'Form', source: 'shadcn', group: 'inputs', base: 'form', priority: 3, size: 'M' },
  { id: 'checkbox', component: 'Checkbox', source: 'shadcn', group: 'inputs', base: 'checkbox', priority: 1, size: 'S' },
  { id: 'radio-group', component: 'RadioGroup', source: 'shadcn', group: 'inputs', base: 'radio-group', priority: 2, size: 'S' },
  { id: 'switch', component: 'Switch', source: 'shadcn', group: 'inputs', base: 'switch', priority: 1, size: 'M', needsSpec: true, note: 'Hardware toggle look (pill with a sliding cap).' },
  { id: 'slider', component: 'Slider', source: 'shadcn', group: 'inputs', base: 'slider', priority: 1, size: 'M' },
  { id: 'select', component: 'Select', source: 'shadcn', group: 'inputs', base: 'select', priority: 2, size: 'M' },
  { id: 'native-select', component: 'NativeSelect', source: 'shadcn', group: 'inputs', base: 'custom', priority: 2, size: 'S' },
  { id: 'combobox', component: 'Combobox', source: 'shadcn', group: 'inputs', base: 'combobox', priority: 3, size: 'L' },
  { id: 'calendar', component: 'Calendar', source: 'shadcn', group: 'inputs', base: 'custom', priority: 4, size: 'L' },

  // ---- display ----
  { id: 'card', component: 'Card', source: 'shadcn', group: 'display', base: 'custom', priority: 1, size: 'S', needsSpec: true, note: 'Glass surface by default; `variant="module"` is the opaque hardware panel that hosts instruments.' },
  { id: 'badge', component: 'Badge', source: 'shadcn', group: 'display', base: 'custom', priority: 1, size: 'S' },
  { id: 'kbd', component: 'Kbd', source: 'shadcn', group: 'display', base: 'custom', priority: 1, size: 'S' },
  { id: 'avatar', component: 'Avatar', source: 'shadcn', group: 'display', base: 'avatar', priority: 2, size: 'S' },
  { id: 'separator', component: 'Separator', source: 'shadcn', group: 'display', base: 'separator', priority: 1, size: 'S' },
  { id: 'aspect-ratio', component: 'AspectRatio', source: 'shadcn', group: 'layout', base: 'custom', priority: 3, size: 'S' },
  { id: 'item', component: 'Item', source: 'shadcn', group: 'display', base: 'custom', priority: 3, size: 'S' },
  { id: 'empty', component: 'Empty', source: 'shadcn', group: 'display', base: 'custom', priority: 3, size: 'S' },
  { id: 'table', component: 'Table', source: 'shadcn', group: 'data', base: 'custom', priority: 3, size: 'M' },
  { id: 'chart', component: 'Chart', source: 'shadcn', group: 'data', base: 'custom', priority: 4, size: 'L' },
  { id: 'carousel', component: 'Carousel', source: 'shadcn', group: 'display', base: 'custom', priority: 4, size: 'L' },

  // ---- feedback ----
  { id: 'alert', component: 'Alert', source: 'shadcn', group: 'feedback', base: 'custom', priority: 2, size: 'S' },
  { id: 'progress', component: 'Progress', source: 'shadcn', group: 'feedback', base: 'progress', priority: 2, size: 'S' },
  { id: 'skeleton', component: 'Skeleton', source: 'shadcn', group: 'feedback', base: 'custom', priority: 2, size: 'S' },
  { id: 'spinner', component: 'Spinner', source: 'shadcn', group: 'feedback', base: 'custom', priority: 1, size: 'S' },
  { id: 'toast', component: 'Toast', source: 'shadcn', alsoCovers: ['sonner'], group: 'feedback', base: 'toast', priority: 2, size: 'M' },

  // ---- overlays ----
  { id: 'dialog', component: 'Dialog', source: 'shadcn', group: 'overlays', base: 'dialog', priority: 2, size: 'M' },
  { id: 'alert-dialog', component: 'AlertDialog', source: 'shadcn', group: 'overlays', base: 'alert-dialog', priority: 2, size: 'S' },
  { id: 'sheet', component: 'Sheet', source: 'shadcn', group: 'overlays', base: 'dialog', priority: 3, size: 'M' },
  { id: 'drawer', component: 'Drawer', source: 'shadcn', group: 'overlays', base: 'drawer', priority: 3, size: 'M' },
  { id: 'popover', component: 'Popover', source: 'shadcn', group: 'overlays', base: 'popover', priority: 2, size: 'S' },
  { id: 'tooltip', component: 'Tooltip', source: 'shadcn', group: 'overlays', base: 'tooltip', priority: 2, size: 'S' },
  { id: 'hover-card', component: 'HoverCard', source: 'shadcn', group: 'overlays', base: 'preview-card', priority: 3, size: 'S' },
  { id: 'dropdown-menu', component: 'DropdownMenu', source: 'shadcn', group: 'overlays', base: 'menu', priority: 2, size: 'M' },
  { id: 'context-menu', component: 'ContextMenu', source: 'shadcn', group: 'overlays', base: 'context-menu', priority: 3, size: 'M' },
  { id: 'command', component: 'Command', source: 'shadcn', group: 'overlays', base: 'autocomplete', priority: 3, size: 'L' },

  // ---- navigation ----
  { id: 'tabs', component: 'Tabs', source: 'shadcn', group: 'navigation', base: 'tabs', priority: 2, size: 'M' },
  { id: 'accordion', component: 'Accordion', source: 'shadcn', group: 'navigation', base: 'accordion', priority: 2, size: 'S' },
  { id: 'collapsible', component: 'Collapsible', source: 'shadcn', group: 'navigation', base: 'collapsible', priority: 2, size: 'S' },
  { id: 'breadcrumb', component: 'Breadcrumb', source: 'shadcn', group: 'navigation', base: 'custom', priority: 3, size: 'S' },
  { id: 'pagination', component: 'Pagination', source: 'shadcn', group: 'navigation', base: 'custom', priority: 3, size: 'S' },
  { id: 'menubar', component: 'Menubar', source: 'shadcn', group: 'navigation', base: 'menubar', priority: 3, size: 'M' },
  { id: 'navigation-menu', component: 'NavigationMenu', source: 'shadcn', group: 'navigation', base: 'navigation-menu', priority: 3, size: 'L' },
  { id: 'sidebar', component: 'Sidebar', source: 'shadcn', group: 'navigation', base: 'custom', priority: 3, size: 'L' },

  // ---- layout and utilities ----
  { id: 'scroll-area', component: 'ScrollArea', source: 'shadcn', group: 'layout', base: 'scroll-area', priority: 3, size: 'S' },
  { id: 'resizable', component: 'Resizable', source: 'shadcn', group: 'layout', base: 'custom', priority: 3, size: 'L' },
  { id: 'direction', component: 'DirectionProvider', source: 'shadcn', group: 'utilities', base: 'direction-provider', priority: 3, size: 'S' },

  // ---- chat and AI surfaces ----
  { id: 'message', component: 'Message', source: 'shadcn', group: 'chat', base: 'custom', priority: 4, size: 'M' },
  { id: 'bubble', component: 'Bubble', source: 'shadcn', group: 'chat', base: 'custom', priority: 4, size: 'S' },
  { id: 'message-scroller', component: 'MessageScroller', source: 'shadcn', group: 'chat', base: 'scroll-area', priority: 4, size: 'M' },
  { id: 'attachment', component: 'Attachment', source: 'shadcn', group: 'chat', base: 'custom', priority: 4, size: 'S' },
  { id: 'code-block', component: 'CodeBlock', source: 'shadcn', group: 'chat', base: 'custom', priority: 4, size: 'M' },
  { id: 'marker', component: 'Marker', source: 'shadcn', group: 'chat', base: 'custom', priority: 4, size: 'S' },
  { id: 'questionnaire', component: 'Questionnaire', source: 'shadcn', group: 'chat', base: 'radio-group', priority: 4, size: 'M' },
  { id: 'trace', component: 'Trace', source: 'shadcn', group: 'chat', base: 'collapsible', priority: 4, size: 'M' },
];
