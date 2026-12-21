import { Kbd } from 'fader-ui';
import type { ComponentDoc } from './types.ts';

// One entry per component. Props are not written here: they are read from the source (plugins/props.ts).
// Examples are files in src/examples/<component>/, and each page needs a `<component>/usage` one.
export const components: ComponentDoc[] = [
  {
    slug: 'badge',
    name: 'Badge',
    folder: 'Badge',
    description: 'A small glass pill that labels or counts something: a status, a tag, a number.',
    hero: { id: 'badge/tones', title: 'Tones' },
    usage: 'badge/usage',
    examples: [
      { id: 'badge/default', title: 'Default' },
      { id: 'badge/with-icon', title: 'With an icon', description: 'Icons size to the text and are decoration: keep a text label beside them.' },
    ],
    accessibility: [
      'A badge is not interactive and has no role. Put it next to a control, or inside one, rather than making it clickable.',
      'A tone is never the only cue: the text must say what the colour means. A bare count needs nearby text that says what it counts, or say it in the badge ("12 takes").',
    ],
    notes: ['Keep the text short: the pill stays on one line and does not truncate.'],
  },
  {
    slug: 'button',
    name: 'Button',
    folder: 'Button',
    base: { name: 'Button', slug: 'button' },
    description: 'A pill-shaped glass button for actions, in four variants and three sizes.',
    hero: { id: 'button/variants', title: 'Variants' },
    usage: 'button/usage',
    examples: [
      { id: 'button/default', title: 'Default', description: 'The default variant is `secondary`.' },
      { id: 'button/sizes', title: 'Sizes' },
      { id: 'button/with-icon', title: 'With an icon' },
      { id: 'button/disabled', title: 'Disabled' },
      {
        id: 'button/as-link',
        title: 'As a link',
        description: (
          <>
            Render another element with <code>render</code>. Set <code>nativeButton=&#123;false&#125;</code> when that element is not a button.
          </>
        ),
      },
    ],
    accessibility: [
      <>
        It is a real <code>&lt;button&gt;</code>: <Kbd>Space</Kbd> and <Kbd>Enter</Kbd> press it, and a visible two-tone focus ring follows the keyboard.
      </>,
      'Use `primary` for the one main action of a view. The variant is a visual weight, not the only cue: the label says what the button does.',
      'When it only has an icon, give it an `aria-label`.',
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    folder: 'Card',
    description: 'A surface that groups related content: frosted glass by default, or an opaque hardware module that hosts instruments.',
    hero: { id: 'card/default', title: 'Glass' },
    usage: 'card/usage',
    examples: [
      { id: 'card/with-aside', title: 'With an aside', description: '`Card.Aside` holds a status (a badge, a light, a switch) or a single action, aligned with the title’s first line.' },
      {
        id: 'card/module',
        title: 'Module',
        description: 'An opaque panel for instruments. On a module, the footer takes a name in `<strong>` at the start and a caption at the end.',
      },
      { id: 'card/module-tones', title: 'Module tones', description: 'Without `tone`, a module takes the theme’s neutral: cream in light, ink in dark.' },
      { id: 'card/module-in-glass', title: 'Module in glass', description: 'The way to show instruments in an app. The reverse, glass inside a module, is not supported.' },
      {
        id: 'card/interactive',
        title: 'Interactive',
        description: 'Put a `Card.Link` in the title to make the whole glass card open something. Other controls in the card stay separate.',
      },
    ],
    accessibility: [
      <>
        A card is a plain <code>div</code>. Render it as <code>&lt;section /&gt;</code> or <code>&lt;article /&gt;</code> with <code>render</code> and it is named by its title.
      </>,
      <>
        The title is an <code>h3</code> by default; pass another level (<code>render=&#123;&lt;h2 /&gt;&#125;</code>) to fit the page outline.
      </>,
      '`Card.Link` is described by the card’s description, and its keyboard focus ring goes round the whole card.',
      'A status in the aside brings its own name: colour alone never carries it.',
    ],
    notes: [
      'An interactive card’s text cannot be selected with the pointer. When people copy from it, use a plain link in the footer instead.',
      'Modules are never interactive: inside one, `Card.Link` is a plain link.',
      'Use `focusRing="inset"` for interactive cards packed closer than the ring’s width.',
    ],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    folder: 'Checkbox',
    base: { name: 'Checkbox', slug: 'checkbox' },
    description: 'A small inset glass box that is checked, unchecked or indeterminate.',
    hero: { id: 'checkbox/states', title: 'States' },
    usage: 'checkbox/usage',
    examples: [
      { id: 'checkbox/default', title: 'Default' },
      { id: 'checkbox/controlled', title: 'Controlled', description: 'Use `checked` with `onCheckedChange`, or `defaultChecked` to let it manage itself.' },
      { id: 'checkbox/disabled', title: 'Disabled' },
      { id: 'checkbox/invalid', title: 'Invalid, in a field', description: 'Inside `Field`, it follows the field’s invalid state and shows the message.' },
    ],
    accessibility: [
      <>
        It has <code>role=&quot;checkbox&quot;</code> and <code>aria-checked</code> (<code>mixed</code> when indeterminate). <Kbd>Space</Kbd> toggles it.
      </>,
      'It has no text of its own: name it by wrapping it in a `Label`, or with a Base UI field label.',
      'The state is shown by a mark (a check or a dash), not by colour alone.',
    ],
  },
  {
    slug: 'field',
    name: 'Field',
    folder: 'Field',
    base: { name: 'Field', slug: 'field' },
    description: 'A label, a control, help text and an error message, stacked.',
    hero: { id: 'field/default', title: 'Default' },
    usage: 'field/usage',
    examples: [
      {
        id: 'field/invalid',
        title: 'Invalid',
        description: 'When you set `invalid` yourself, add `match` to `Field.Error` so it shows.',
      },
      {
        id: 'field/validation',
        title: 'Validation',
        description: 'Without children, `Field.Error` shows what `validate` returns (or the browser’s message), here after the field loses focus.',
      },
      { id: 'field/disabled', title: 'Disabled', description: 'The label fades and the control is disabled with it.' },
      { id: 'field/with-switch', title: 'With a switch', description: 'Any fader-ui or Base UI control takes the field’s label and state.' },
    ],
    accessibility: [
      'The label names the control, and the description is linked to it as its screen-reader description.',
      'An error is shown by text after a danger icon, not by colour alone. Keep it specific (“Enter a tempo from 20 to 300”).',
    ],
    notes: ['A field holds one control. Its parts stack in a column; for a settings row, lay `Field.Root` out as a grid.'],
  },
  {
    slug: 'input',
    name: 'Input',
    folder: 'Input',
    base: { name: 'Input', slug: 'input' },
    description: 'A single-line text field in inset glass.',
    hero: { id: 'input/default', title: 'Default' },
    usage: 'input/usage',
    examples: [
      { id: 'input/sizes', title: 'Sizes', description: 'The size sets the height and padding; the text stays body size.', stack: true },
      { id: 'input/in-field', title: 'In a field', description: 'Inside `Field`, it takes the field’s label and description.' },
      { id: 'input/invalid', title: 'Invalid', description: 'The field’s `invalid` state colours the input and the error text.' },
      { id: 'input/disabled', title: 'Disabled and read-only', stack: true },
    ],
    accessibility: [
      'Every input needs a name: a visible `Label` linked with `htmlFor` or a `Field.Label`, or an `aria-label` when there is no visible text.',
      'An error is shown by text and by the border; keep the message specific ("Enter a tempo from 20 to 300").',
    ],
    notes: ['`size` replaces the native `size` attribute. To set a width, use CSS.'],
  },
  {
    slug: 'kbd',
    name: 'Kbd',
    folder: 'Kbd',
    description: 'A key on the keyboard, drawn as a miniature keycap.',
    hero: { id: 'kbd/combination', title: 'Combination' },
    usage: 'kbd/usage',
    examples: [
      { id: 'kbd/default', title: 'Default' },
      { id: 'kbd/in-text', title: 'In text' },
    ],
    accessibility: ['It is a native `<kbd>` element and does nothing when clicked.', 'For a combination, put one `Kbd` per key next to each other.'],
  },
  {
    slug: 'keycap',
    name: 'Keycap',
    folder: 'Keycap',
    base: { name: 'Toggle', slug: 'toggle' },
    description: 'A mechanical key that latches on and off, with a status light that is lit while it is on.',
    hero: { id: 'keycap/tones', title: 'Tones' },
    usage: 'keycap/usage',
    examples: [
      { id: 'keycap/default', title: 'Default', description: 'Without a tone, the key takes the theme’s neutral: cream in light, ink in dark.' },
      { id: 'keycap/with-icon', title: 'With an icon' },
      { id: 'keycap/controlled', title: 'Controlled', description: 'Use `pressed` with `onPressedChange`, or `defaultPressed`.' },
      { id: 'keycap/disabled', title: 'Disabled' },
    ],
    accessibility: [
      <>
        It is a toggle button: <Kbd>Space</Kbd> and <Kbd>Enter</Kbd> latch it, and the state is exposed as <code>aria-pressed</code>.
      </>,
      'On is shown three ways: the light is lit, the key sits lower, and `aria-pressed` is set.',
      'The label is the accessible name. The icon is hidden from assistive technology.',
    ],
    notes: ['For a flat glass on/off button in a toolbar, use `Toggle`.'],
  },
  {
    slug: 'knob',
    name: 'Knob',
    folder: 'Knob',
    base: { name: 'Slider', slug: 'slider' },
    description: 'A rotary aluminium knob in a printed tick scale, turned by dragging or with the keys.',
    hero: { id: 'knob/default', title: 'Default' },
    usage: 'knob/usage',
    examples: [
      { id: 'knob/formatted', title: 'Formatted value', description: '`formatValue` gives the readout and the screen-reader value the same text.' },
      { id: 'knob/sizes', title: 'Sizes', description: '`sm` has major ticks only; `md` is the default.' },
      { id: 'knob/controlled', title: 'Controlled', description: 'Use `value` with `onValueChange`, or `defaultValue`.' },
      { id: 'knob/without-label', title: 'Without a visible label', description: 'Give the dial an `aria-label` when there is no `Knob.Label`.' },
      { id: 'knob/disabled', title: 'Disabled' },
    ],
    accessibility: [
      <>
        The dial is a <code>slider</code>: <Kbd>←</Kbd> <Kbd>→</Kbd> <Kbd>↑</Kbd> <Kbd>↓</Kbd> step it, <Kbd>Page Up</Kbd> <Kbd>Page Down</Kbd> move by larger steps, and <Kbd>Home</Kbd> <Kbd>End</Kbd> jump to the ends.
      </>,
      '`Knob.Label` names the dial. Without one, give `Knob.Dial` an `aria-label`.',
      'The dial reads out the text from `formatValue` (`aria-valuetext`), so what you see is what you hear.',
    ],
    notes: [
      'Drag up or right to turn it up, down or left to turn it down; a full sweep is the same distance whatever the size.',
      'The scale takes the text colours of the surface it sits on, such as a module card.',
    ],
  },
  {
    slug: 'label',
    name: 'Label',
    folder: 'Label',
    description: 'The visible name of a form control, as a native label.',
    hero: { id: 'label/default', title: 'Default' },
    usage: 'label/usage',
    examples: [
      { id: 'label/wrapping', title: 'Wrapping the control' },
      {
        id: 'label/in-field',
        title: 'In a field',
        description: (
          <>
            Render it through Base UI&rsquo;s field label, <code>&lt;Field.Label render=&#123;&lt;Label /&gt;&#125;&gt;</code>, so it is linked to the field&rsquo;s control and follows its disabled state.
          </>
        ),
      },
    ],
    accessibility: ['It is a native `<label>`: clicking it focuses or toggles its control, and screen readers read it as the control’s name.', 'Link it with `htmlFor`, or wrap the control.'],
  },
  {
    slug: 'led',
    name: 'Led',
    folder: 'Led',
    description: 'A small status light in its socket, round or pill, lit in the warm “on” light or a status colour.',
    hero: { id: 'led/tones', title: 'Tones', stack: true },
    usage: 'led/usage',
    examples: [
      { id: 'led/default', title: 'Default' },
      { id: 'led/pill', title: 'Pill', description: 'A pill is for a light along an edge, such as on a key.' },
      { id: 'led/with-label', title: 'With a label', description: 'A label makes the light meaningful: say what it means and its state, and update it when the light changes.' },
      { id: 'led/in-text', title: 'In text' },
      { id: 'led/sizes', title: 'Sizes', description: 'It is sized from the surrounding text: set `font-size` to resize it.' },
    ],
    accessibility: [
      'Without `label`, the light is decorative and hidden from assistive technology.',
      <>
        With <code>label</code>, it is an image named by that text. Write the meaning and the state (&ldquo;Recording: on&rdquo;) and update it when <code>lit</code> or <code>tone</code> changes.
      </>,
      'A lit light also glows, so the state is not carried by colour alone.',
    ],
  },
  {
    slug: 'separator',
    name: 'Separator',
    folder: 'Separator',
    base: { name: 'Separator', slug: 'separator' },
    description: 'A hairline that divides content, horizontal or vertical.',
    hero: { id: 'separator/horizontal', title: 'Horizontal' },
    usage: 'separator/usage',
    examples: [{ id: 'separator/vertical', title: 'Vertical', description: 'A vertical line stretches to the height of its flex or grid row. Elsewhere, give it a `block-size`.' }],
    accessibility: ['It is exposed as `role="separator"` with its orientation.'],
  },
  {
    slug: 'slider',
    name: 'Slider',
    folder: 'Slider',
    base: { name: 'Slider', slug: 'slider' },
    description: 'A horizontal instrument slider: a dark groove, an orange fill and a small cream thumb. One value, or a range with two thumbs.',
    hero: { id: 'slider/default', title: 'Default' },
    usage: 'slider/usage',
    examples: [
      { id: 'slider/formatted', title: 'Formatted value', description: '`formatValue` gives the readout and the screen-reader value the same text.' },
      { id: 'slider/range', title: 'Range', description: 'Two thumbs. Give each its own name with `getAriaLabel`, since the formatted value no longer says which end it is.' },
      { id: 'slider/controlled', title: 'Controlled', description: 'Use `value` with `onValueChange`, or `defaultValue`.' },
      { id: 'slider/disabled', title: 'Disabled' },
    ],
    accessibility: [
      <>
        Each thumb is a <code>slider</code>: <Kbd>←</Kbd> <Kbd>→</Kbd> <Kbd>↑</Kbd> <Kbd>↓</Kbd> step it, <Kbd>Page Up</Kbd> <Kbd>Page Down</Kbd> move by larger steps, and <Kbd>Home</Kbd> <Kbd>End</Kbd> jump to the ends.
      </>,
      '`Slider.Label` names every thumb unless a thumb has its own name.',
      'The thumb reads out the text from `formatValue` (`aria-valuetext`), so what you see is what you hear.',
    ],
    notes: ['The slider is horizontal only. The thumb stays inside the groove at both ends.'],
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    folder: 'Spinner',
    description: 'A ring of small dots that light up in turn while something loads.',
    hero: { id: 'spinner/default', title: 'Default' },
    usage: 'spinner/usage',
    examples: [
      { id: 'spinner/sizes', title: 'Sizes', description: 'It is 1em square, so it follows the font size of its parent.' },
      { id: 'spinner/in-button', title: 'In a button' },
    ],
    accessibility: [
      <>
        It is a <code>status</code> region whose text is <code>label</code>, hidden visually.
      </>,
      <>
        Screen readers do not reliably read a live region that appears already filled, so also set <code>aria-busy</code> on the region that is loading.
      </>,
      'Under reduced motion the ring stays still.',
    ],
  },
  {
    slug: 'switch',
    name: 'Switch',
    folder: 'Switch',
    base: { name: 'Switch', slug: 'switch' },
    description: 'An on/off switch for a setting that applies at once: a cream cap that slides along a sunken pill track.',
    hero: { id: 'switch/states', title: 'States' },
    usage: 'switch/usage',
    examples: [
      { id: 'switch/with-light', title: 'With a light', description: '`light` adds a round light beside the track, lit while the switch is on.' },
      { id: 'switch/controlled', title: 'Controlled', description: 'Use `checked` with `onCheckedChange`, or `defaultChecked`.' },
      { id: 'switch/disabled', title: 'Disabled and read-only' },
      { id: 'switch/invalid', title: 'Invalid, in a field', description: 'Inside `Field`, it follows the field’s invalid state and shows the message.' },
    ],
    accessibility: [
      <>
        It has <code>role=&quot;switch&quot;</code> and <code>aria-checked</code>. <Kbd>Space</Kbd> switches it.
      </>,
      'It has no text of its own: name it by wrapping it in a `Label`, or with a `Field.Label`.',
      'On is shown by the cap’s position as well as the fill, so the state is not carried by colour. The light is decoration.',
    ],
    notes: ['For a setting that only applies when a form is submitted, use `Checkbox`.'],
  },
  {
    slug: 'toggle',
    name: 'Toggle',
    folder: 'Toggle',
    base: { name: 'Toggle', slug: 'toggle' },
    description: 'A glass button that stays on or off, such as a formatting or filter switch in a toolbar.',
    hero: { id: 'toggle/states', title: 'States' },
    usage: 'toggle/usage',
    examples: [
      { id: 'toggle/default', title: 'Default' },
      { id: 'toggle/sizes', title: 'Sizes' },
      { id: 'toggle/controlled', title: 'Controlled', description: 'Use `pressed` with `onPressedChange`, or `defaultPressed`.' },
      { id: 'toggle/disabled', title: 'Disabled' },
    ],
    accessibility: [
      <>
        It is a toggle button: <Kbd>Space</Kbd> and <Kbd>Enter</Kbd> switch it, and the state is exposed as <code>aria-pressed</code>.
      </>,
      'Off is an inset pill; on is a raised plate with a visible edge and a heavier label, so the state is not carried by colour.',
    ],
    notes: ['The heavier label is a little wider, so turning the toggle on can nudge what follows it in a row.', 'For a hardware key with a light, use `Keycap`.'],
  },
];
