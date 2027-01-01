import { Kbd } from 'fader-ui';
import type { ComponentDoc } from './types.ts';

// One entry per component. Props are not written here: they are read from the source (plugins/props.ts).
// Examples are files in src/examples/<component>/, and each page needs a `<component>/usage` one.
export const components: ComponentDoc[] = [
  {
    slug: 'accordion',
    name: 'Accordion',
    folder: 'Accordion',
    base: { name: 'Accordion', slug: 'accordion' },
    description: 'A stack of rows that each show or hide a section of content, with a turning chevron and panels that open by height.',
    hero: { id: 'accordion/default', title: 'Default' },
    usage: 'accordion/usage',
    examples: [
      { id: 'accordion/multiple', title: 'Multiple', description: 'With `multiple`, several items stay open. `value` and `defaultValue` list the open items’ values.' },
      { id: 'accordion/disabled', title: 'Disabled item', description: 'A disabled item fades and cannot be opened; the others still work. `disabled` on the root locks every item.' },
      {
        id: 'accordion/on-glass',
        title: 'On glass',
        description: 'On a glass card, the usual home of an accordion. Here the card’s title is an `h3`, so each `Accordion.Header` renders an `h4`.',
      },
    ],
    accessibility: [
      <>
        Each trigger is a button with <code>aria-expanded</code> and <code>aria-controls</code>, inside a heading (an <code>h3</code> by default; pass <code>render</code> to change the level).{' '}
        <Kbd>Tab</Kbd> moves from trigger to trigger, and <Kbd>Space</Kbd> or <Kbd>Enter</Kbd> opens and closes its panel.
      </>,
      'An open panel is a `region` named by its trigger.',
      'The trigger’s text is its accessible name. The chevron is hidden from assistive technology; it turns when the panel opens, and the content shows, so the state is not carried by colour.',
      'Under reduced motion, panels open and close at once.',
    ],
    notes: [
      'The arrow keys do not move between triggers: Base UI follows the current APG accordion guidance, which dropped that roving focus.',
      '`keepMounted` keeps closed panels in the DOM. `hiddenUntilFound` lets the browser’s find in page open the panel that holds a match.',
      'There are no sizes, variants or custom icon. For a single section, use `Collapsible`.',
    ],
  },
  {
    slug: 'alert',
    name: 'Alert',
    folder: 'Alert',
    description: 'A message that stays in the page: a glass surface with a status icon on a tinted plate, a title, a description and optional actions.',
    hero: { id: 'alert/default', title: 'Default' },
    usage: 'alert/usage',
    examples: [
      { id: 'alert/tones', title: 'Tones', description: 'Each tone has its own icon shape, and each title says its status in words, so colour is never the only cue.' },
      {
        id: 'alert/with-actions',
        title: 'With actions',
        description:
          '`Alert.Actions` puts a row of buttons under the text. This alert stands for one shown in response to something, so it has `role="status"`, stays mounted and changes its text when you try again.',
      },
      { id: 'alert/title-only', title: 'Title only', description: 'A title alone is centred on the icon’s plate.' },
      { id: 'alert/custom-icon', title: 'Custom icon', description: '`icon` replaces the tone’s glyph with your own inline SVG, drawn in `currentColor`. It stays on the tone’s plate.' },
    ],
    accessibility: [
      'It has no live-region role by default, so a message that is already there when the page loads is not announced over everything else.',
      'When you show or change one in response to something, pass `role="status"` (read once the screen reader is idle), keep it mounted and change its content. Use `role="alert"` only for an urgent message: it interrupts, and is read even when inserted.',
      'The icon is an image named by `iconLabel`, read before the title. By default that is the status in English (`Success`, `Warning`, `Error`; none for `neutral`): pass a translation, or `iconLabel=""` to hide the icon when the title already says the status.',
      'Each tone has its own icon shape. Say the status in the title too (“Recording stopped”).',
    ],
    notes: [
      'It is not a dialog and does not go away by itself. There is no close button: put a `Button` in `Alert.Actions` when the person can dismiss it. For a short message that goes away by itself, use `Toast`.',
      'There are no accent tones (teal, coral…): an alert reports a status, and coral must never read as danger.',
      'Inside a glass card, the alert keeps its own glass, a step more opaque. Do not put it on a module: glass inside a module is not supported.',
      'Pass `render={<h2 />}` to `Alert.Title` when the message starts a section.',
    ],
  },
  {
    slug: 'alert-dialog',
    name: 'AlertDialog',
    folder: 'AlertDialog',
    base: { name: 'AlertDialog', slug: 'alert-dialog' },
    description: 'A modal window that asks the user to confirm or cancel an action before going on. A click outside does not close it: the user answers.',
    hero: { id: 'alert-dialog/default', title: 'Destructive' },
    usage: 'alert-dialog/usage',
    examples: [{ id: 'alert-dialog/confirmation', title: 'Confirmation', description: 'A confirmation that loses nothing: the main action is a `primary` button.' }],
    accessibility: [
      'The popup has `role="alertdialog"` and `aria-modal="true"`. `AlertDialog.Title` names it, and `AlertDialog.Description` describes it, read when it opens.',
      'Focus moves into it when it opens and stays there, and returns to the trigger when it closes. Put the safe choice (Cancel) first in `AlertDialog.Actions`: as the first control, it takes focus.',
      <>
        <Kbd>Esc</Kbd> closes it; a click on the scrim does not. While it is open, the page behind is inert and does not scroll.
      </>,
      'Under reduced motion it appears and disappears at once.',
    ],
    notes: [
      'It is `Dialog` with another root: its parts render Dialog’s classes (`fader-dialog-*`) and take Dialog’s props, listed above under AlertDialog’s names.',
      'Render a `Button` through `AlertDialog.Trigger` and `AlertDialog.Close`, and run the action in the `onClick` of the button that answers.',
      'In a right-to-left app whose direction is set on a container rather than on `<html>`, set it with `DirectionProvider`: the portal leaves that container, and the popup takes its direction from the provider.',
      'There are no size variants, icon slot or styles for nested alert dialogs. For a window the user may dismiss with a click outside, use `Dialog`.',
    ],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    folder: 'Avatar',
    base: { name: 'Avatar', slug: 'avatar' },
    description: 'A person’s picture in a round glass inset, or their initials when there is no picture.',
    hero: { id: 'avatar/default', title: 'Default' },
    usage: 'avatar/usage',
    examples: [
      {
        id: 'avatar/initials',
        title: 'Initials',
        description: 'With no `Avatar.Image`, the fallback shows. It also stands in while an image loads and if it fails; `delay` (ms, as in the usage above) holds it back, so a fast image does not flash the initials first.',
      },
      { id: 'avatar/tones', title: 'Tones', description: '`tone` colours the fallback: inset glass (`neutral`) or an accent plate, to tell people apart. The image covers it once loaded.' },
      { id: 'avatar/sizes', title: 'Sizes', description: '`sm` and `md` match the heights of small and medium controls, so an avatar lines up with buttons in a row; `lg` is for a profile header.' },
      { id: 'avatar/with-name', title: 'With a name' },
    ],
    accessibility: [
      '`Avatar.Image` needs an `alt`: the person’s name, or `""` when the name is written next to the avatar, so it is not read twice.',
      'Screen readers read the initials as they are. When the name is not written next to the avatar, give `Avatar.Fallback` `role="img"` and an `aria-label` with the full name.',
      'A tone is never the only cue: the initials say who it is.',
    ],
    notes: [
      'It is not interactive: wrap it in a link or a button to make it one.',
      'There is no stack of overlapping avatars, status dot or initials computed from a name.',
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    folder: 'Badge',
    description: 'A small glass pill that labels or counts something: a status, a tag, a number.',
    hero: { id: 'badge/tones', title: 'Neutral and status' },
    usage: 'badge/usage',
    examples: [
      { id: 'badge/default', title: 'Default', description: 'Neutral raised glass. A badge takes a hue only when the hue says something.' },
      {
        id: 'badge/accents',
        title: 'Accents, with a key',
        description: 'An accent tone is for a hue the page gives a meaning to. Here each bus keeps its colour across the page, and the badges are the key. Never pick an accent to decorate.',
      },
      { id: 'badge/with-icon', title: 'With an icon', description: 'Icons size to the text and are decoration: keep a text label beside them.' },
    ],
    accessibility: [
      'A badge is not interactive and has no role. Put it next to a control, or inside one, rather than making it clickable.',
      'A tone is never the only cue: the text must say what the colour means. A bare count needs nearby text that says what it counts, or say it in the badge ("12 takes").',
    ],
    notes: [
      'A badge is neutral by default. Use a status tone (`success`, `warning`, `danger`) to report a status, and an accent tone (`teal`, `coral`, `orange`, `lilac`) only for a hue the page defines, such as a channel or a category with a key. Coral looks close to danger: never use it for a status.',
      'Keep the text short: the pill stays on one line and does not truncate.',
    ],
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
    description: 'A surface that groups related content: frosted glass by default, an opaque hardware module that hosts instruments, or one flat colour for a short text.',
    hero: { id: 'card/default', title: 'Glass' },
    usage: 'card/usage',
    examples: [
      { id: 'card/with-aside', title: 'With an aside', description: '`Card.Aside` holds a status (a badge, a light, a switch) or a single action, aligned with the title’s first line.' },
      {
        id: 'card/module',
        title: 'Module',
        description: 'An opaque panel for instruments. On a module, the footer takes a name in `<strong>` at the start and a caption at the end.',
      },
      {
        id: 'card/module-tones',
        title: 'Module tones',
        description:
          'A neutral (`cream`, `ink`) or an accent (`teal`, `coral`, `orange`, `lilac`); every tone keeps its identity in both themes (ink is a step lighter in the dark theme, so that it stands off the canvas). Without `tone`, a module is cream, the default neutral, in both themes; pick `ink` for a dark module. This sheet puts the accents side by side only to compare them: a view keeps to two accents at most.',
      },
      { id: 'card/module-in-glass', title: 'Module in glass', description: 'The way to show instruments in an app. The reverse, glass inside a module, is not supported.' },
      {
        id: 'card/flat',
        title: 'Flat',
        description:
          '`variant="flat"`: one flat colour for a short text that deserves it, orange by default, with near-black text and no bevel, grain or shadow. It holds text and links only, and a `Card.Link` in the title makes the whole card open something.',
      },
      {
        id: 'card/flat-tones',
        title: 'Flat tones',
        description:
          'A flat card takes one of the four accents (`orange`, `lilac`, `teal`, `coral`) and is the same in both themes; its description and captions use a deep shade of the hue. This sheet puts the four side by side only to compare them: a flat card counts as one of a view’s two accents, and two of the same hue never touch.',
      },
      {
        id: 'card/interactive',
        title: 'Interactive',
        description: 'Put a `Card.Link` in the title to make the whole glass or flat card open something. Other controls in the card stay separate.',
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
      'A module’s face has a fine fixed grain and a lower lip in its wall shade. Its body holds instruments, legends and short captions; paragraphs go on glass or on a flat card.',
      'The grain is an inline `data:` image in the stylesheet. Under a Content Security Policy whose `img-src` does not allow `data:`, it is not drawn and the face is plain; nothing else changes.',
      'A flat card is never nested: it sits on the canvas, beside glass cards, and holds no card, button, field or instrument. Its `tone` is an accent; a neutral one falls back to orange.',
      'Keep accent modules to about one in three, and avoid placing two side by side.',
      'Use `focusRing="inset"` for interactive cards packed closer than the ring’s width.',
      'A glass card can hold one more glass card, drawn a step lighter; deeper nesting is not supported. A module inside a module is not a pattern: group modules in a `Rack`, side by side in a `Rack.Row`. For one channel of a mixing desk, use `ChannelStrip`, a module that lays out its instruments.',
    ],
  },
  {
    slug: 'channel-strip',
    name: 'ChannelStrip',
    folder: 'ChannelStrip',
    description:
      'One channel of a mixing desk: a tall module that lays out the instruments for one source (knobs, keys, lights, a fader beside its meter) with its name at the bottom.',
    hero: { id: 'channel-strip/default', title: 'Channel' },
    usage: 'channel-strip/usage',
    examples: [
      {
        id: 'channel-strip/mixer',
        title: 'Mixer',
        description:
          'Strips side by side in a `Rack.Row`. Each keeps its own width; stretched to the tallest, the knobs line up along the top and the faders and names along the bottom, whatever the number of knobs. A muted channel shows it on its mute key.',
      },
      {
        id: 'channel-strip/tones',
        title: 'Tones',
        description:
          'The Card module tones; without `tone`, cream in both themes. The instruments keep their own looks. This sheet puts the accents side by side only to compare them: a real mixer keeps them to about one strip in three.',
      },
      {
        id: 'channel-strip/lights',
        title: 'Lights',
        description:
          '`ChannelStrip.Light` puts a caption under your `Led`. The caption is hidden from assistive technology: label the light with the caption and its state (“Clip: on”). Items that do not fit wrap onto a second row.',
      },
      {
        id: 'channel-strip/letter-keys',
        title: 'Letter keys',
        description: 'Short keys sit side by side in a row of your own. A key that shows a single letter is named by what it does, starting with the letter.',
      },
      {
        id: 'channel-strip/embossed-name',
        title: 'Name on label tape',
        description: 'An `EmbossedLabel` in the Name, for a hand-labelled desk. Taped names take two of the tape’s own lines, so they line up with each other.',
      },
    ],
    accessibility: [
      'The strip is a `group` named by its `ChannelStrip.Name`: a screen reader announces “Vocals, group” on entering it, so each control keeps a short name (“Mute”) and eight channels are still told apart. A development warning is logged when a strip has no Name.',
      <>
        The Name is not a heading, since it comes after the controls it names. For heading navigation, render it as one: <code>render=&#123;&lt;h3 /&gt;&#125;</code>.
      </>,
      'The strip adds no keys and is not focusable. Tab moves through the knobs, the keys and the fader in source order, which is always the visual order, and finishes one channel before the next.',
      'A light is read once, by its own label: the caption under it is hidden. A development warning is logged when the light in a `ChannelStrip.Light` has no label.',
      'Name each meter with `aria-label` (“Level”, “Left level”): it shows no visible label in the Level section.',
      'The engraved lines between sections are decorative. In forced colours they become a thin system-colour line.',
    ],
    notes: [
      'The sections only place what you put in them: the strip never renders an instrument or changes its props, except the caption of a light item.',
      'The documented order is Knobs, Keys, Lights, Level, Name; the strip never reorders sections. Every section but the Name is optional.',
      'Put the fader first in the Level section and the meters after it. The meters are lifted so that the fader’s minimum and each meter’s lowest segment sit on one line; this holds for a meter with no visible label or readout.',
      'The Name always takes two lines’ height, so names of one or two lines keep the faders of a row aligned; a longer name wraps between words. Keep names short.',
      'A name on label tape takes two of the tape’s own lines, which are taller than text lines: in one row, use plain names or taped names for every strip, not a mix, or the faders will not line up.',
      'There are no horizontal strips, two-column knob layouts, compact mode, selected channel or keyboard model across channels.',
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
      'It has no text of its own: name it by wrapping it in a `Label`, or in a `Field.Label` inside a `Field.Root`, as in the invalid example.',
      'The state is shown by a mark (a check or a dash), not by colour alone.',
    ],
    notes: ['For an option that needs a line of description, present the checkbox as an `OptionRow`.'],
  },
  {
    slug: 'collapsible',
    name: 'Collapsible',
    folder: 'Collapsible',
    base: { name: 'Collapsible', slug: 'collapsible' },
    description: 'One section of content that the user shows or hides, with the same ghost trigger and turning chevron as an Accordion row.',
    hero: { id: 'collapsible/default', title: 'Default' },
    usage: 'collapsible/usage',
    examples: [
      { id: 'collapsible/controlled', title: 'Controlled', description: 'Use `open` with `onOpenChange`, or `defaultOpen`.' },
      { id: 'collapsible/disabled', title: 'Disabled', description: '`disabled` locks the trigger, which fades.' },
    ],
    accessibility: [
      <>
        The trigger is a button with <code>aria-expanded</code> and <code>aria-controls</code>: <Kbd>Space</Kbd> and <Kbd>Enter</Kbd> open and close the panel.
      </>,
      'The trigger’s text is its accessible name. The chevron is hidden from assistive technology and turns when the panel opens, so the state is not carried by colour.',
      'Under reduced motion the panel opens and closes at once.',
    ],
    notes: [
      'The trigger spans the root’s width. For an inline trigger, narrow it with `className`.',
      '`keepMounted` on `Collapsible.Panel` keeps it in the DOM while closed. `hiddenUntilFound` lets the browser’s find in page open it.',
      'There are no hairlines, sizes or custom icon. For several sections in a stack, use `Accordion`.',
    ],
  },
  {
    slug: 'combobox',
    name: 'Combobox',
    folder: 'Combobox',
    base: { name: 'Combobox', slug: 'combobox' },
    description: 'A text field with a list on floating glass that narrows as you type, to choose one item.',
    hero: { id: 'combobox/default', title: 'Default' },
    usage: 'combobox/usage',
    examples: [
      {
        id: 'combobox/sizes',
        title: 'Sizes',
        description: '`size` on `Combobox.InputGroup` sets the height and padding, as on `Input`; the text stays body size. The clear button shows only while there is a choice to clear.',
        stack: true,
      },
      {
        id: 'combobox/groups',
        title: 'Groups',
        description: 'With grouped `items` (`{ value, items }`), the list’s function renders a `Combobox.Group` with a `Combobox.GroupLabel`, and a `Combobox.Collection` renders the group’s matches.',
      },
      { id: 'combobox/invalid', title: 'Invalid', description: 'The field’s `invalid` state colours the edge and shows the error text.' },
      {
        id: 'combobox/disabled',
        title: 'Disabled and read-only',
        description: 'A disabled field fades and cannot be typed in or opened. A read-only one sits on the surface tint with its edge kept, without its clear button: the list opens, but nothing can be chosen.',
        stack: true,
      },
    ],
    accessibility: [
      <>
        Base UI gives the text box the <code>combobox</code> role and the list its <code>listbox</code> and options. Typing opens and filters the list, the arrow keys move the highlight, <Kbd>Enter</Kbd> chooses, and{' '}
        <Kbd>Esc</Kbd> closes the list. Focus stays in the text box.
      </>,
      'Name the text box with a `Field.Label` in a `Field.Root`, a `Label` linked with `htmlFor`, or an `aria-label`. Base UI’s own label part only labels a trigger, so it is not part of this component.',
      'The clear and trigger buttons stay out of the tab order. In a field, the trigger is named by the field’s label; otherwise it is named “Show options”, and the clear button “Clear”. Pass `aria-label` to translate them.',
      '`Combobox.Empty` is a polite live region: its message is announced when nothing matches.',
      'The chosen item shows a check. The highlighted item sits on a raised plate with a marker at its leading edge. Neither relies on colour alone.',
    ],
    notes: [
      'Pass `items` to `Combobox.Root` so the list filters as you type and `Combobox.Empty` knows when nothing matches. Always include a `Combobox.Empty`: without it, a search with no match leaves an empty strip of glass open. Items shaped `{ value, label }` show their label in the field; for other objects, pass `itemToStringLabel`.',
      '`Combobox.Popup` holds Base UI’s portal, positioner and popup, and takes the positioner’s placement props (`side`, `align`, `sideOffset`…) and the portal’s `container`. The list opens below the field, at least as wide as it.',
      '`multiple` is passed to Base UI, but there are no chips: the chosen items show only as checks in the list. Async loading, a status line, virtualised lists, inline autocomplete styling and an input inside the popup are not covered.',
      'In a right-to-left app, wrap it in `DirectionProvider` so that `inline-start` and `inline-end` sides and `start` and `end` alignment follow the reading direction.',
      'For a short fixed list without typing, use `Select`.',
    ],
  },
  {
    slug: 'context-menu',
    name: 'ContextMenu',
    folder: 'ContextMenu',
    base: { name: 'ContextMenu', slug: 'context-menu' },
    description: 'A list of actions that opens where the user right-clicks or long-presses an area, on the same floating glass and with the same items as a DropdownMenu.',
    hero: { id: 'context-menu/default', title: 'Default' },
    usage: 'context-menu/usage',
    examples: [
      {
        id: 'context-menu/checkbox-and-radio',
        title: 'Checkbox and radio items',
        description: 'A `CheckboxItem` turns a setting on or off and shows a check when on; the `RadioItem`s of a `RadioGroup` choose one value and show a dot. Choosing either keeps the menu open.',
      },
      {
        id: 'context-menu/submenu',
        title: 'Submenu',
        description: 'A `SubmenuRoot` holds a `SubmenuTrigger` and its own `Popup`, which opens beside the item, on hover, on press or with the arrow key towards the reading end.',
      },
      {
        id: 'context-menu/disabled',
        title: 'Disabled',
        description: '`disabled` on an item fades it and keeps it from being chosen. On `Root`, the area does not open the menu, and the browser’s own menu shows instead.',
      },
    ],
    accessibility: [
      'Base UI gives the `menu` and its `menuitem`, `menuitemcheckbox` and `menuitemradio` items their roles and states. Once it is open, focus is in the menu: the arrow keys move the highlight, typing jumps to an item, and Esc closes it.',
      <>
        From the keyboard, the menu opens with the <code>contextmenu</code> event the browser fires on the focused element: <Kbd>Shift</Kbd> + <Kbd>F10</Kbd> or the context-menu key in most browsers on Windows and Linux, and the browser chooses the point, near the focused element. So focus must be able to reach the area: put a control in it, or give it{' '}
        <code>tabIndex={'{0}'}</code>, a role and a name, as in the examples. It then shows the two-tone focus ring.
      </>,
      'macOS browsers have no standard key for it, and on touch screens it takes a long press (half a second, without moving). A context menu is hidden until asked for: give each of its actions another way in too, such as a button, a `DropdownMenu` or a keyboard shortcut.',
      'Checked items show a check or a dot, and the highlighted item a marker at its leading edge, so neither relies on colour.',
      'Under reduced motion the menu appears and disappears at once.',
    ],
    notes: [
      'It is `DropdownMenu` with another root and trigger: its popup and items render DropdownMenu’s classes (`fader-dropdown-menu-*`) and take DropdownMenu’s props, listed above under ContextMenu’s names.',
      '`ContextMenu.Trigger` renders a `<div>` that draws nothing but its focus ring: style the area yourself, or render your own element through it with `render`.',
      'The menu opens at the point asked for, its top start corner just below and after it. `ContextMenu.Popup` takes Base UI’s placement props (`side`, `align`, `sideOffset`, `collisionPadding`, `anchor`…) and `container`; `sideOffset` adds to the gap. Base UI keeps the corner on the point only without `side` and with an `align` other than `center`.',
      'In a right-to-left app, wrap it in `DirectionProvider` so that sides, alignment and submenus follow the reading direction.',
      'There is no arrow, backdrop, filtering or keyboard-shortcut slot.',
    ],
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    folder: 'Dialog',
    base: { name: 'Dialog', slug: 'dialog' },
    description: 'A modal window on floating glass over a smoked scrim, for a task or a message that needs attention before the user goes back to the page.',
    hero: { id: 'dialog/default', title: 'Default' },
    usage: 'dialog/usage',
    examples: [
      { id: 'dialog/with-form', title: 'With a form', description: 'Glass fields sit on the floating glass. The name is only saved when the user presses Rename.' },
      { id: 'dialog/controlled', title: 'Controlled', description: 'Use `open` with `onOpenChange` to close the dialog yourself, for example once the work is done.' },
    ],
    accessibility: [
      'The popup has `role="dialog"`. `Dialog.Title` names it and `Dialog.Description` describes it.',
      <>
        Focus moves into the dialog when it opens and stays there, and returns to the trigger when it closes. <Kbd>Esc</Kbd> and a click on the scrim close it.
      </>,
      'While it is open, the page behind is inert and does not scroll.',
      'When nothing inside can take focus, the popup itself takes it and shows the focus ring.',
      'Under reduced motion it appears and disappears at once.',
    ],
    notes: [
      '`Dialog.Trigger` and `Dialog.Close` have no style of their own: render a `Button` through them with `render`.',
      '`Dialog.Actions` is a layout part of fader-ui’s own: it puts the buttons at the end edge, the main action last, and wraps them when the dialog is narrow.',
      'Content taller than the viewport scrolls inside the dialog.',
      'In a right-to-left app whose direction is set on a container rather than on `<html>`, set it with `DirectionProvider`: the portal leaves that container, and the popup takes its direction from the provider.',
      'There are no size variants, close icon in the corner or styles for nested dialogs. For a confirmation that must be answered, use `AlertDialog`; for a panel at an edge of the screen, use `Drawer`.',
    ],
  },
  {
    slug: 'direction',
    name: 'DirectionProvider',
    folder: 'DirectionProvider',
    description: 'Sets the reading direction, left to right or right to left, for everything inside it: the layout, the text and the keyboard.',
    hero: { id: 'direction/right-to-left', title: 'Right to left', description: 'The first tab, the labels and the start of the slider sit on the right; Arrow Left moves to the next tab and raises the slider.' },
    usage: 'direction/usage',
    examples: [
      {
        id: 'direction/nested',
        title: 'Nested',
        description: 'A nested provider switches direction for one part of the page: here a playback position that runs left to right inside a page that reads right to left.',
      },
    ],
    accessibility: [
      'It sets `dir` on a wrapper, so browsers and screen readers read the text in that direction.',
      'The arrow keys follow it: in a right-to-left part, Arrow Left moves to the next tab, radio or toggle and raises a slider.',
      'It does not set the language. Set `lang` on the page or on an element as well, so screen readers pronounce the text correctly.',
    ],
    notes: [
      'It does two things: it puts its children in a `div` with that `dir`, which the CSS follows (fader-ui lays out with logical properties), and it gives the direction to Base UI, which decides with it what the arrow keys, logical sides (`inline-start`) and swipes mean. A bare `dir` attribute does only the first.',
      'The wrapper has no box of its own (`display: contents`), so it changes no layout; style a child instead. Without a box it starts no paragraph: put text in an element such as a `p`, not directly in the provider, or it keeps the direction of the paragraph around it. It renders a `div`, so it cannot go inside a `p`, a `button` or a list.',
      'Popups (Dialog, Popover, Select…) carry a right-to-left direction over when their portal leaves the wrapper. A left-to-right part nested in a page whose `<html>` is `dir="rtl"` does not carry its direction over: its popups read right to left.',
      '`useDirection()` returns the direction of the closest provider, or `ltr` outside any; it does not read `dir` attributes. Built on Base UI’s DirectionProvider.',
    ],
  },
  {
    slug: 'dot-matrix',
    name: 'DotMatrix',
    folder: 'DotMatrix',
    description: 'A small pixel screen behind dark glass that spells a short text in fader-ui’s own pixel font, or shows pixel art, still or animated: a status word, a counter, a face, a tiny chart.',
    hero: { id: 'dot-matrix/default', title: 'Default' },
    usage: 'dot-matrix/usage',
    examples: [
      { id: 'dot-matrix/tones', title: 'Tones', description: 'Text lights in one display colour per screen: pale yellow (default), orange or lilac.', stack: true },
      { id: 'dot-matrix/alignment', title: 'Alignment', description: '`align` puts lines at the start (default), the centre or the end; a right-to-left container mirrors it. Text is centred vertically.', stack: true },
      {
        id: 'dot-matrix/lines',
        title: 'Lines and overflow',
        description: 'Line breaks stack lines 10 rows apart while `rows` allow. Text wider than the screen is clipped at the end, its last visible glyph replaced by a three-pixel ellipsis; extra lines are dropped the same way.',
        stack: true,
      },
      {
        id: 'dot-matrix/pixel-art',
        title: 'Pixel art',
        description: '`bitmap` takes one string per row: `.` unlit, `y`, `o` and `l` for yellow, orange and lilac. A smaller bitmap is centred, a larger one clipped. Any other character is drawn unlit and warned about in development.',
      },
      {
        id: 'dot-matrix/animation',
        title: 'Animation',
        description: '`frames` play in order, each for `frameDuration` (150 ms) or its own `duration`, once (stopping on the last frame) or with `loop`. `playing` pauses and resumes; `frame` pins one frame.',
      },
      {
        id: 'dot-matrix/scrolling',
        title: 'Scrolling text',
        description: 'With `scroll`, text wider than the screen enters from the inline end at about 15 columns a second, on one line, and stops at its start position (or loops).',
      },
      { id: 'dot-matrix/sizes', title: 'Sizes', description: '`medium` (default) and `large`, twice the pixel pitch. In a narrower container the screen scales down as a whole.', stack: true },
      {
        id: 'dot-matrix/with-real-text',
        title: 'With real text',
        description: 'Pixel text cannot be resized, so essential content also appears as real text; mark the screen `decorative` so it is not read twice.',
      },
    ],
    accessibility: [
      'It is presentational: not focusable, and the pointer passes through it. To make it clickable, put it inside a `Button`, which gives the name, the focus and the keyboard.',
      'Text is present as visually hidden real text, read in place, once, even while it scrolls or is clipped; the pixels are hidden.',
      'Pixel art is an image: the types require `aria-label` or `aria-labelledby` (describe the picture or the whole animation, not each frame), unless it is `decorative`.',
      'Playback that runs longer than five seconds (looping, or a scrolling sentence) needs a visible control that drives `playing` (WCAG 2.2.2). Under reduced motion the screen shows the final frame and stays still.',
      'A large screen is limited to three changes a second while the changing area could flash (WCAG 2.3.1). It is not a live region; add `aria-live="polite"` if its text is a status message.',
      'Under forced colours, lit pixels use the system text colour on the system background.',
    ],
    notes: [
      'The pixel font covers printable ASCII and a few symbols (arrows, check, cross, heart, note, bullet, degree); anything else shows a hollow box. Glyphs keep their left-to-right order in a right-to-left container.',
      'There are no brightness levels, round dots, images or fonts to load, and no vertical or multi-line scrolling.',
    ],
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    folder: 'Drawer',
    base: { name: 'Drawer', slug: 'drawer' },
    description: 'A panel on floating glass that slides in from an edge of the screen over a smoked scrim, for settings, details or a short task beside the page. A swipe towards its edge puts it away.',
    hero: { id: 'drawer/default', title: 'Bottom' },
    usage: 'drawer/usage',
    examples: [
      {
        id: 'drawer/side',
        title: 'From a side',
        description: '`swipeDirection` picks the edge, which is also the way a swipe closes the drawer: `left` and `right` give a side panel as tall as the screen, `up` a drawer at the top.',
      },
      { id: 'drawer/controlled', title: 'Controlled', description: 'Use `open` with `onOpenChange` to close the drawer yourself, for example once the settings are saved.' },
    ],
    accessibility: [
      'The popup has `role="dialog"`. `Drawer.Title` names it and `Drawer.Description` describes it.',
      <>
        Focus moves to the drawer itself when it opens (it shows the focus ring when opened from the keyboard) and stays inside it; it returns to the trigger when the drawer closes. <Kbd>Esc</Kbd>, a click on the scrim and a swipe
        towards the drawer’s edge close it. Always give it a visible close button too: not everyone can swipe.
      </>,
      'While it is open, the page behind is inert and does not scroll.',
      'The grip on a top or bottom drawer is decoration, hidden from assistive technology.',
      'Under reduced motion it appears and disappears at once; a swipe still moves it.',
    ],
    notes: [
      '`Drawer.Trigger` and `Drawer.Close` have no style of their own: render a `Button` through them with `render`.',
      '`Drawer.Popup` puts Base UI’s `Drawer.Viewport` around itself and `Drawer.Content` around its children, so you do not write them. A mouse drag on the content selects text; touch swipes from anywhere.',
      'The edge is physical: a `right` drawer is on the right in a right-to-left page too. Pick `left` or `right` from the reading direction if the drawer should open at the start side.',
      'Content too long for the drawer scrolls inside it. It always leaves a strip of scrim open, so there is somewhere to tap.',
      'In a right-to-left app whose direction is set on a container rather than on `<html>`, set it with `DirectionProvider`: the portal leaves that container, and the popup takes its direction from the provider.',
      'Snap points, nested drawer styles, an indented page behind the drawer, a swipe area to open it and size variants are not part of it yet. For a window in the middle of the screen, use `Dialog`.',
    ],
  },
  {
    slug: 'dropdown-menu',
    name: 'DropdownMenu',
    folder: 'DropdownMenu',
    base: { name: 'Menu', slug: 'menu' },
    description: 'A list of actions that opens from a button, on floating glass: plain items, settings that turn on and off, one choice from a set, and submenus.',
    hero: { id: 'dropdown-menu/default', title: 'Default' },
    usage: 'dropdown-menu/usage',
    examples: [
      {
        id: 'dropdown-menu/checkbox-and-radio',
        title: 'Checkbox and radio items',
        description: 'A `CheckboxItem` turns a setting on or off and shows a check when on; the `RadioItem`s of a `RadioGroup` choose one value and show a dot. Choosing either keeps the menu open (`closeOnClick` changes that).',
      },
      {
        id: 'dropdown-menu/groups',
        title: 'Groups',
        description: 'A `Group` with a `GroupLabel` names a set of items; a `Separator` draws a hairline between sets. A `LinkItem` is an item that goes to a page.',
      },
      {
        id: 'dropdown-menu/submenu',
        title: 'Submenu',
        description: 'A `SubmenuRoot` holds a `SubmenuTrigger` and its own `Popup`. The submenu opens beside the item, its first item level with it, on hover, on press or with the arrow key towards the reading end.',
      },
      {
        id: 'dropdown-menu/with-icons',
        title: 'With icons',
        description: 'An icon before the label takes the text size. `variant="destructive"` prints the item in the danger shade and highlights it on a danger plate.',
      },
      {
        id: 'dropdown-menu/disabled',
        title: 'Disabled',
        description: '`disabled` on an item fades it and keeps it from being chosen; the arrow keys still reach it. On `Root`, the trigger does not open the menu.',
      },
    ],
    accessibility: [
      'Base UI gives the trigger, the `menu` and its `menuitem`, `menuitemcheckbox` and `menuitemradio` items their roles and states.',
      <>
        <Kbd>Enter</Kbd>, <Kbd>Space</Kbd> or <Kbd>ArrowDown</Kbd> on the trigger opens the menu and moves focus into it. The arrow keys move the highlight, typing jumps to an item, and <Kbd>Esc</Kbd> closes the menu and returns focus to the trigger.
      </>,
      'The menu is modal by default: while it is open, the rest of the page does not take the pointer and focus stays in it.',
      'Checked items show a check or a dot, and the highlighted item a marker at its leading edge, so neither relies on colour.',
      'Under reduced motion the menu appears and disappears at once.',
    ],
    notes: [
      '`DropdownMenu.Trigger` has no style of its own: render a `Button` through it.',
      '`DropdownMenu.Popup` wraps Base UI’s portal and positioner, so it takes their placement props (`side`, `align`, `sideOffset`, `collisionPadding`, `anchor`…) and `container`. It lines up with the trigger’s start edge by default.',
      'In a right-to-left app, wrap it in `DirectionProvider` so that sides, alignment and submenus follow the reading direction.',
      'There is no arrow, backdrop, detached trigger, filtering or keyboard-shortcut slot. A `Kbd` can go in an item, but nothing lays it out. For a list that narrows as you type, use `Combobox`.',
      '`ContextMenu` opens the same popup and items where you right-click or long-press, and `Menubar` opens them from a row of menus.',
    ],
  },
  {
    slug: 'embossed-label',
    name: 'EmbossedLabel',
    folder: 'EmbossedLabel',
    description: 'A short name on a strip of plastic label tape with raised letters, as if punched out on a label maker and stuck on the device: the name of a module, a channel or a rack.',
    hero: { id: 'embossed-label/tones', title: 'Tones' },
    usage: 'embossed-label/usage',
    examples: [
      { id: 'embossed-label/on-module', title: 'On a module', description: 'As a module’s title and a tag in its footer. It looks the same on every module, on glass and on the canvas: the pale edge line keeps the tape apart from dark surfaces, the deep tape from pale ones.' },
      { id: 'embossed-label/in-text', title: 'In text', description: 'The letters sit on the text’s baseline, and the line that holds the label grows to fit the tape.' },
      { id: 'embossed-label/sizes', title: 'Sizes', description: 'It takes the font size of the text around it: set `font-size` on it or its parent to resize it.' },
      { id: 'embossed-label/wrapped', title: 'Wrapped', description: 'It is meant for a few words. In a narrow container the text wraps, and each line becomes its own piece of tape; it is never cut off.' },
      { id: 'embossed-label/as-label', title: 'As a field’s label', description: '`render` renders another element, such as a `label` tied to a field or a heading. The tape stays on an inline span inside it.' },
    ],
    accessibility: [
      'It is plain text in a `span` with no role, so it can sit in a heading, a card title, a table cell or a form label and its text joins their name. With `render`, it becomes that heading or label itself.',
      'Its text is its own content, with no `aria-label`: it is read, translated and found by in-page search. The tape, the sheen and the relief are drawn by CSS and are not part of the text.',
      'The letters reach 4.5:1 against every tape, at the tape’s lightest point. In forced colours the tape disappears and each piece keeps a thin border in the system text colour.',
      'The tone is decoration: a label never shows a status by its colour alone. Use `Badge`, an `Led` with text, or words in the label.',
    ],
    notes: [
      'It is not focusable and does nothing when clicked. For a panel’s ordinary title use `Card.Title`, for a status or a count `Badge`, and to show a key `Kbd`.',
      'The text is shown as given, never in capitals; write a short tag of two or three letters in capitals yourself.',
      'There are five deep tapes and one pale letter colour, the same in both themes. There is no cream, clear or bright tape, because pale raised letters cannot be read on them.',
    ],
  },
  {
    slug: 'fader',
    name: 'Fader',
    folder: 'Fader',
    base: { name: 'Slider', slug: 'slider' },
    description: 'A vertical channel fader: a cream cap that slides along a dark groove with an accent fill, beside a printed scale.',
    hero: { id: 'fader/default', title: 'Default' },
    usage: 'fader/usage',
    examples: [
      { id: 'fader/formatted', title: 'Formatted value', description: '`formatValue` gives the readout and the screen-reader value the same text.' },
      { id: 'fader/bank', title: 'Bank', description: 'Faders side by side make values easy to compare at a glance.' },
      { id: 'fader/tones', title: 'Tones', description: '`tone` picks the fill’s accent material: `orange` (default), `lilac`, `teal` or `coral`. The cap stays cream.' },
      { id: 'fader/sizes', title: 'Sizes', description: '`sm` is about two thirds of `md`. The travel does not change with the size: it is the `--fader-fader-travel` token.' },
      { id: 'fader/scales', title: 'Scales', description: '`majorTicks` (both ends included) and `minorTicks` (between two majors) set the scale. Leave `Fader.Scale` out for a fader without one.' },
      { id: 'fader/without-label', title: 'Without a visible label', description: 'Without `Fader.Label`, name the cap with `aria-label` on `Fader.Thumb`.' },
      { id: 'fader/disabled', title: 'Disabled' },
      { id: 'fader/on-module', title: 'On a module', description: 'The scale, label and readout take the text colours of the surface they sit on.' },
    ],
    accessibility: [
      <>
        The cap holds a <code>slider</code> input: <Kbd>↑</Kbd> <Kbd>↓</Kbd> <Kbd>←</Kbd> <Kbd>→</Kbd> step it, <Kbd>Page Up</Kbd> <Kbd>Page Down</Kbd> move by larger steps, and <Kbd>Home</Kbd> <Kbd>End</Kbd> jump to the ends.
      </>,
      '`Fader.Label` names the cap. Without one, give `Fader.Thumb` an `aria-label`.',
      'The cap reads out the text from `formatValue` (`aria-valuetext`), so what you see is what you hear.',
      'The scale is decoration, hidden from assistive technology. While the cap has keyboard focus, the ring goes round the whole control.',
    ],
    notes: [
      'Vertical only, with one value. Set the travel with the `--fader-fader-travel` token on the root or an ancestor; it never goes under `--fader-fader-travel-min`.',
      'In a right-to-left page the scale moves to the other side of the groove; nothing else mirrors.',
      'There is no horizontal fader, wheel input, double-click reset, fine adjustment, read-only state, tick labels, bipolar fill or detents. For a horizontal control, use `Slider`.',
      'For a whole mixing-desk channel, with the fader, its meter, knobs and keys laid out, use `ChannelStrip`.',
    ],
  },
  {
    slug: 'flip-clock',
    name: 'FlipClock',
    folder: 'FlipClock',
    description: 'A split-flap display for a short numeric readout (a time of day, a countdown, a score or a counter): ink flaps with cream digits in a dark bezel, turning when a digit changes. It only displays; your app formats the value and changes it.',
    hero: { id: 'flip-clock/default', title: 'Default' },
    usage: 'flip-clock/usage',
    examples: [
      {
        id: 'flip-clock/counters',
        title: 'Counters',
        description: 'Digits, `-` and space take a flap each; `:` and `.` separate groups. Keep the length fixed (`"0042"`, not `"42"`) so the display keeps its size. `valueText` says what the number means.',
      },
      { id: 'flip-clock/sizes', title: 'Sizes', description: 'Set `font-size` on the display: the flaps, the bezel and the lights scale together. The default is 3rem.', stack: true },
      {
        id: 'flip-clock/changing',
        title: 'Changing value',
        description: 'Only the flaps whose digit changes turn, the rightmost first. A change during a flip hurries it, then the flap turns once to the latest digit. `flip={false}` changes digits at once. This score is announced politely once it has been steady for a second.',
      },
      { id: 'flip-clock/on-module', title: 'On a module', description: 'Under the card’s title, which names it through `aria-labelledby`, with a status at the top right and a caption below. The bezel makes it an object on glass and on every module tone.' },
    ],
    accessibility: [
      'It is not focusable and takes no input. The root is a `group` (or pass `role="timer"` for elapsed or remaining time), named by `label` or `aria-labelledby`; the types require one of them.',
      'The flaps are hidden from assistive technology. The value as drawn (or `valueText`) is in the page once, as text that is always current.',
      'By default nothing is announced, so a clock never speaks on its own. `announce="polite"` is for counters whose changes matter: a change is announced once it has been steady for a second, and a value that keeps changing at most once every five seconds, with its latest value.',
      'Under reduced motion, and with `flip={false}`, digits change at once with no rotation.',
      'A display that updates by itself for more than five seconds, such as a clock with seconds, is moving content (WCAG 2.2.2): give users a way to pause or hide it, or turn flipping off.',
    ],
    notes: [
      'It never reads the clock or runs a timer, and never pads, rounds or localises: 12- or 24-hour time, leading zeros and an AM/PM marker are yours. Put a marker beside the display, not in the value.',
      'Any other character shows as a blank flap, is read as a space, and logs a warning in development.',
      'The digits run left to right in a right-to-left page too; the display itself takes its place from the container. The separator lights do not blink.',
    ],
  },
  {
    slug: 'gauge',
    name: 'Gauge',
    folder: 'Gauge',
    base: { name: 'Meter', slug: 'meter' },
    description: 'An analogue dial: an orange needle over a printed scale, under clear cover glass, in an ink bezel. It shows one measured value in a range, such as a temperature, a pressure or a load. It is a reading, not a control; your app supplies the value.',
    hero: { id: 'gauge/default', title: 'Default' },
    usage: 'gauge/usage',
    examples: [
      {
        id: 'gauge/zones',
        title: 'Zones',
        description: 'With `warning` and `danger`, bands are printed outside the ticks from each threshold: the danger band is twice as thick as the warning band. A value equal to a threshold is in its zone, and the value text adds “high” or “too high” (`zoneLabels` changes the words).',
      },
      {
        id: 'gauge/peak',
        title: 'Peak light',
        description: '`peak` draws a red light in the bottom gap: `true` lit, `false` unlit, absent no light. You decide what a peak is and how long it holds; the light changes at most three times a second, and the value text adds “peak” (`peakLabel`).',
      },
      {
        id: 'gauge/units',
        title: 'Units and formatting',
        description: '`unit` is printed under the hub and added to the readout and the value text (“2.5 bar”). `formatValue` turns a number into text without the unit, for the numbers on the scale too. Keep the unit short. `showValue` prints the readout under the dial; without it, there is none.',
      },
      {
        id: 'gauge/divisions',
        title: 'Divisions',
        description: '`divisions` (5 by default, kept between 2 and 12) sets the major ticks. Where neighbouring numbers would touch, the dial prints every second or third one from `min`, always the maximum; the ticks are never thinned.',
      },
      { id: 'gauge/sizes', title: 'Sizes', description: '`sm` (majors only, no numbers) fits beside a line of text; `md` is the default.' },
      { id: 'gauge/decorative', title: 'Decorative', description: '`decorative` hides the whole gauge from assistive technology, so the same value must be given in text beside it.' },
      {
        id: 'gauge/live',
        title: 'Changing value',
        description: 'The needle swings to each new value in about a quarter of a second, from wherever it is, without overshoot. The value text never waits for it.',
      },
      { id: 'gauge/on-module', title: 'On a module', description: 'Its usual place, in a row with knobs. The bezel makes it an object, so it looks the same on glass and on every module tone; the label and readout take the surface’s text colours.' },
    ],
    accessibility: [
      'It is a `meter`: not focusable, and nothing on it is interactive.',
      'The types require a name: `label` (a visible caption), `aria-label` or `aria-labelledby`, unless the gauge is `decorative`.',
      'The value text is the formatted value and `unit`, never a percentage of the range. A gauge whose number means nothing without a unit must set `unit` or a `formatValue` that says it.',
      'Zones are told by the band’s thickness and in words in the value text, the peak by lit versus unlit and in words, so colour is never the only signal.',
      'It is not a live region: if crossing a threshold matters, announce it with your own status message. Under reduced motion the needle jumps and the light switches without fading.',
    ],
    notes: [
      'One component, not compound, like `LevelMeter`: the types can require a name, and the label and readout sit in fixed places under the bezel.',
      'The dial is cream in both themes, wherever the gauge sits, and never mirrors: clockwise is more, also right to left.',
      'There is no peak detection, smoothing or VU ballistics, no non-linear or centre-zero scale and one needle only. Values and thresholds are clamped to `min`–`max`; a warning at or above danger is ignored with a warning in development.',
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
      {
        id: 'field/with-switch',
        title: 'With a switch',
        description: 'A control built on a Base UI form control, such as `Switch`, `Checkbox`, `RadioGroup`, `Slider` or `Combobox`, takes the field’s label and state. `Keycap`, `Toggle` and `Pad` do not: name them with their own text or an `aria-label`.',
      },
      {
        id: 'field/with-radio-group',
        title: 'With a radio group',
        description: 'The field’s label names the group. Each option sits in a `Field.Item` that holds its own `Field.Label`, wrapping the `Radio`.',
      },
    ],
    accessibility: [
      'The label names the control, and the description is linked to it as its screen-reader description.',
      'An error is shown by text after a danger icon, not by colour alone. Keep it specific (“Enter a tempo from 20 to 300”).',
      'In a radio group, `Field.Item` gives each option its own naming scope; without it, the group and its radios take each other’s names.',
    ],
    notes: [
      'A field holds one control. Its parts stack in a column; for a settings row, lay `Field.Root` out as a grid.',
      'For a `Select`, use `Select.Label` instead of `Field.Label`: a native label would open the list on click.',
    ],
  },
  {
    slug: 'hover-card',
    name: 'HoverCard',
    folder: 'HoverCard',
    base: { name: 'Preview Card', slug: 'preview-card' },
    description: 'A preview of what a link leads to, on floating glass, shown while the pointer rests on the link or the link has keyboard focus.',
    hero: { id: 'hover-card/default', title: 'Default' },
    usage: 'hover-card/usage',
    examples: [
      {
        id: 'hover-card/with-arrow',
        title: 'With an arrow',
        description: '`HoverCard.Arrow` adds a glass point aimed at the link. `side` on the positioner chooses where the card opens (`bottom` by default); it flips when there is no room.',
      },
      {
        id: 'hover-card/delay',
        title: 'Delay',
        description: 'The card opens after the pointer rests on the link for `delay` milliseconds (600 by default) and closes `closeDelay` milliseconds (300) after it leaves the link and the card. Set both on `HoverCard.Trigger`.',
      },
    ],
    accessibility: [
      'The card is a visual extra for sighted pointer and keyboard users. Touch screens do not open it (a tap follows the link), screen readers are not told about it, and the keyboard cannot reach anything inside it. Put nothing in the card that the linked page does not also show, and no controls or links that only it offers.',
      <>
        Keyboard focus on the link opens the card after the same delay; <Kbd>Esc</Kbd> closes it, and focus stays on the link.
      </>,
      'The trigger is a link: give it an `href` to the page it previews, and link text that names that page.',
      'The link has the colour of the text around it and an underline, which is what identifies it: it takes no hue. Under the pointer and while its card is open, the underline thickens.',
      'Under reduced motion the card appears and disappears at once.',
    ],
    notes: [
      'The card grows up to `--fader-hover-card-max-inline-size` and never past the room beside the link. Its children sit in an inner box, `fader-hovercard-content`, that stacks them with a small gap: `className` styles the card, not that box. Content taller than the room scrolls under the pointer’s wheel only, so keep previews short.',
      'The link takes the colour of the text around it, so it reads wherever that text does. Keep its underline if you restyle it: nothing else tells it from the text.',
      'In a right-to-left app, wrap the positioner in `DirectionProvider` so that `inline-start`, `inline-end`, `start` and `end` follow the reading direction.',
      'There are no styles for detached triggers (`createHandle`), for the content moving between triggers (Base UI’s `Viewport`), or for a backdrop. For a panel that opens on press and can hold controls, use `Popover`.',
    ],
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
    notes: [
      '`size` replaces the native `size` attribute. To set a width, use CSS.',
      'For text on several lines, use `Textarea`; for a one-time code, `OtpInput`; for a text field with a list of suggestions, `Combobox`.',
    ],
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
    alsoExports: ['KeyBed'],
    folder: 'Keycap',
    base: { name: 'Toggle', slug: 'toggle' },
    description: 'A mechanical key that latches on and off, with a status light that is lit while it is on, and the key bed that a bank of keys shares.',
    hero: { id: 'keycap/tones', title: 'Tones', description: 'Every tone, in a `KeyBed` of three columns.' },
    usage: 'keycap/usage',
    examples: [
      { id: 'keycap/default', title: 'Default', description: 'Without a tone, the key is cream, the default neutral, in both themes.' },
      { id: 'keycap/with-icon', title: 'With an icon', description:
          'The glyph sits at the top left of the face and the key sizes it: pass the `svg` itself, with a `viewBox` and no size of its own. Only an `svg` that is the direct child is sized; a glyph inside a wrapper element keeps its own size.',
      },
      { id: 'keycap/sizes', title: 'Sizes', description: '`md` is the default; `lg` is for a bank of a few keys that lead a panel. The keys of one bed are all of one size.' },
      {
        id: 'keycap/key-bed',
        title: 'Key bed',
        description:
          '`KeyBed` is the shallow dark well that keys that touch share. It reads the same on a module and directly on glass. When the keys form a set, give it `role="group"` and a name.',
      },
      {
        id: 'keycap/key-bed-columns',
        title: 'Key bed in columns',
        description:
          '`columns` makes a grid of equal cells, each key as wide as its cell, in a bed as wide as that many square keys. In a container too narrow for them the grid takes as many columns as fit and the keys widen to fill their cells. A cell does not grow with its label: a long label wraps on the face and a word wider than the face breaks, so keep the labels short. Without `columns` the keys stand in one row and wrap when they do not fit.',
      },
      { id: 'keycap/on-module', title: 'On a module', description: 'A single key, or keys spaced apart, stand on a module panel without a bed.' },
      { id: 'keycap/controlled', title: 'Controlled', description: 'Use `pressed` with `onPressedChange`, or `defaultPressed`.' },
      { id: 'keycap/disabled', title: 'Disabled' },
    ],
    accessibility: [
      <>
        It is a toggle button: <Kbd>Space</Kbd> and <Kbd>Enter</Kbd> latch it, and the state is exposed as <code>aria-pressed</code>.
      </>,
      'On is shown three ways: the light is lit, the key sits lower, and `aria-pressed` is set.',
      'The label is the accessible name. The icon is hidden from assistive technology.',
      <>
        A key bed is a plain <code>div</code> with no role and no name: each key stays a toggle button with its own tab stop. When the keys form a set with a meaning, give the bed <code>role="group"</code> and a name with <code>aria-label</code> or <code>aria-labelledby</code>.
      </>,
    ],
    notes: [
      '`tone` is one of two neutrals (`cream`, `ink`) or four accents (`teal`, `coral`, `orange`, `lilac`).',
      'A key has no recess of its own: place it in a `KeyBed` or on a module, never bare on glass or on the page.',
      'The grain on a key’s face is an inline `data:` image in the stylesheet. Under a Content Security Policy whose `img-src` does not allow `data:`, it is not drawn and the face is plain; nothing else changes.',
      '`KeyBed` holds keycaps only and adds no keyboard model or single selection; for one choice among several, use `ToggleGroup`.',
      'For a flat glass on/off button in a toolbar, use `Toggle`; for a square backlit pad that you strike, `Pad`.',
    ],
  },
  {
    slug: 'knob',
    name: 'Knob',
    folder: 'Knob',
    base: { name: 'Slider', slug: 'slider' },
    description: 'A rotary knob in a printed tick scale, in aluminium or a dark finish, turned by dragging or with the keys.',
    hero: { id: 'knob/module', title: 'On a module' },
    usage: 'knob/usage',
    examples: [
      { id: 'knob/default', title: 'Default' },
      { id: 'knob/formatted', title: 'Formatted value', description: '`formatValue` gives the readout and the screen-reader value the same text.' },
      {
        id: 'knob/sizes',
        title: 'Sizes',
        description: '`sm` has major ticks only; `md` is the default; `lg` is for a knob that anchors its module. A knob never scales by itself: choose the size for the room it has.',
      },
      {
        id: 'knob/finish',
        title: 'Finish',
        description:
          '`aluminium`, the default, is pale brushed metal with an ink pointer and holds on every surface. `dark` is a dark, nearly matte metal with a pale pointer, for pale and accent panels; its collar carries a pale edge line, so it also holds on dark surfaces.',
      },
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
      'On a module, size the module to the knob, not the knob to the module: with its scale, the knob should span more than half of the module’s body, about three fifths, as at the top of this page. The dark finish anchors a pale or an accent panel.',
      'For a knob that clicks between a few named positions, use `RotarySelector`, which has the aluminium finish only.',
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
        description: 'Inside a `Field`, use `Field.Label`: it is drawn as this label, linked to the field’s control, and fades with the field when it is disabled.',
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
      {
        id: 'led/activity',
        title: 'Activity',
        description:
          '`activity="blink"` turns a lit light on and off once a second; `activity="pulse"` makes it swell and settle every two seconds without ever looking unlit. Each runs as a burst of about four seconds, then the light holds steady lit. A burst starts when the light turns on or the activity changes; to play it again for the same state, remount the light (a new `key`).',
      },
      {
        id: 'led/continuous',
        title: 'Continuous',
        description: '`continuous` runs the activity until you remove it. Then you must let the user stop it: here, a button next to the light.',
      },
    ],
    accessibility: [
      'Without `label`, the light is decorative and hidden from assistive technology.',
      <>
        With <code>label</code>, it is an image named by that text. Write the meaning and the state (&ldquo;Recording: on&rdquo;) and update it when <code>lit</code> or <code>tone</code> changes.
      </>,
      'A lit light also glows, so the state is not carried by colour alone.',
      'An activity is never announced and never changes the name. Name the state it stands for (“Recording armed”), not the motion, and give that state in words too: the motion stops after a burst and under reduced motion, where the light is steadily lit.',
      <>
        With <code>continuous</code>, you MUST let the user pause, stop or hide the activity (WCAG 2.2.2): render a control that removes <code>activity</code>, or remove it yourself within five seconds. Restarting bursts back to back counts as continuous.
      </>,
      'Every activity stays under three flashes a second (WCAG 2.3.1). If you blink a steady light yourself by toggling `lit` (with network traffic, for example), hold each on or off state long enough that it changes at most three times a second.',
    ],
    notes: [
      'Keep activity for a state that deserves attention for a moment: a steady light carries the same information more calmly. Show at most one or two activity lights on a screen at a time.',
      'For a row of lights that one running light crosses, use `LedChase`.',
    ],
  },
  {
    slug: 'led-chase',
    name: 'LedChase',
    folder: 'LedChase',
    description: 'A row of status lights that one running light crosses again and again, like the scanning row on a piece of test equipment.',
    hero: { id: 'led-chase/default', title: 'Default' },
    usage: 'led-chase/usage',
    examples: [
      { id: 'led-chase/tones', title: 'Tones', description: '`tone` lights every light of the row in the same colour; `lit={false}` leaves every light dark.', stack: true },
      { id: 'led-chase/counts', title: 'Counts', description: '`count` sets the number of lights, from 3 to 12 (5 by default). `shape="pill"` draws pill lights.', stack: true },
      {
        id: 'led-chase/continuous',
        title: 'Continuous',
        description: '`continuous` keeps the chase running until `lit` turns false. Then you must let the user stop it: here, a button next to the row.',
      },
    ],
    accessibility: [
      'Without `label`, the row is decorative and hidden from assistive technology; give the state in visible text next to it.',
      'With `label`, the row is one image named by that text, its lights hidden. Name the state the chase stands for (“Searching for devices”), not the motion, and update it when that state changes. It is never announced.',
      'By default the chase is a burst of whole passes, about four seconds, then every light holds steady lit; under reduced motion a lit row is steady from the start. Each light comes on at most about 1.7 times a second (WCAG 2.3.1).',
      <>
        With <code>continuous</code>, you MUST let the user pause, stop or hide the chase (WCAG 2.2.2): render a control that turns it off, or turn it off yourself within five seconds.
      </>,
    ],
    notes: [
      'The running light goes from the inline start to the end, so it runs from right to left in a right-to-left layout. To play a burst again for the same state, remount the row (a new `key`).',
      'Show at most one or two activity lights on a screen at a time.',
      'For one light that blinks or pulses, use `Led` with `activity`.',
    ],
  },
  {
    slug: 'level-meter',
    name: 'LevelMeter',
    folder: 'LevelMeter',
    base: { name: 'Meter', slug: 'meter' },
    description: 'A level that changes over time (audio, voice, signal), shown as lights: a segmented bar in a dark glass window, or a speaker grille whose holes light from the centre. It is a reading, not a control; your app supplies the value.',
    hero: { id: 'level-meter/default', title: 'Default' },
    usage: 'level-meter/usage',
    examples: [
      {
        id: 'level-meter/zones',
        title: 'Zones',
        description: 'With `warning` and `danger`, the segments light green below the first threshold (instead of the plain yellow), amber from `warning` and red from `danger`; a wider gap separates the zones, and the value text adds “high” or “too high” (`zoneLabels` changes the words).',
      },
      {
        id: 'level-meter/peak',
        title: 'Peak',
        description: '`peak` lights one segment alone above the bar, in its zone’s colour. You hold and release it; a peak at or below the value is ignored.',
      },
      {
        id: 'level-meter/horizontal',
        title: 'Horizontal',
        description: '`orientation="horizontal"` fills from the inline start, with the label and readout on a row above.',
      },
      { id: 'level-meter/segments', title: 'Segments', description: '`segments` (12 by default, kept between 5 and 40) sets the bar’s length; each segment keeps its size.' },
      { id: 'level-meter/sizes', title: 'Sizes', description: '`compact` fits beside a line of text; `instrument` (default) stands beside a fader or a knob.' },
      {
        id: 'level-meter/grille',
        title: 'Grille',
        description: '`variant="grille"` lights a round speaker grille from the centre outwards, the holes on the edge at half brightness. The bar-only props are type errors on a grille.',
      },
      {
        id: 'level-meter/decorative',
        title: 'Decorative',
        description: '`decorative` hides the whole meter from assistive technology, so the same information must be given in text beside it.',
      },
      {
        id: 'level-meter/live',
        title: 'Changing value',
        description: 'A light rises at once and fades as it falls. The meter does no smoothing or peak hold of its own: this example holds the peak in its own state.',
      },
      { id: 'level-meter/on-module', title: 'On a module', description: 'The bezel and the plaque make the meter an object, so it looks the same on glass and on every module tone.' },
    ],
    accessibility: [
      'It is a `meter`: not focusable, and nothing on it is interactive.',
      'The types require a name: `label` (a visible caption), `aria-label` or `aria-labelledby`, unless the meter is `decorative`.',
      'The value text is a percentage by default. For any other unit, pass `formatValue` (or Base UI’s `format`): the readout and the value text then say the same thing, such as “-12 dB”.',
      'Zones are told by the gap at each boundary and the zone word in the value text, not by colour alone.',
      'It is not a live region. Under reduced motion the lights change without a transition. If the meter is drawn much larger than its tokens, it limits how fast large areas can change, so it does not flash; the value itself is never delayed.',
    ],
    notes: [
      'One component, not compound: a single component can require a name in its types, and the label and readout sit in fixed places outside the bezel.',
      'It does not read audio. There is no built-in peak hold or smoothing, no printed scale, no stereo pair and no needle, and the light colours are fixed. For a needle over a printed scale, use `Gauge`.',
      'Values are clamped to `min`–`max`. A segment lights once the value reaches the middle of its slice, and a threshold inside a slice gives the whole segment the higher zone.',
    ],
  },
  {
    slug: 'lever-switch',
    name: 'LeverSwitch',
    folder: 'LeverSwitch',
    base: { name: 'Switch', slug: 'switch' },
    description: 'An on/off switch drawn as a metal toggle lever mounted through the panel: up is on, down is off. It behaves exactly like `Switch`, for module panels and hardware showcases.',
    hero: { id: 'lever-switch/states', title: 'States' },
    usage: 'lever-switch/usage',
    examples: [
      {
        id: 'lever-switch/legends',
        title: 'Legends',
        description: '`checkedLegend` and `uncheckedLegend` print a short word above and below the lever’s travel; give both or neither. The one the lever points to takes the surface’s text colour, the other its muted colour.',
      },
      { id: 'lever-switch/with-light', title: 'With a light', description: '`light` adds a round light on the inline-end side of the lever, lit while the switch is on.' },
      { id: 'lever-switch/controlled', title: 'Controlled', description: 'Use `checked` with `onCheckedChange`, or `defaultChecked`.' },
      {
        id: 'lever-switch/on-module',
        title: 'On a module',
        description:
          'Its usual place, on any of the six module tones: the dark collar and lever outline stand out on cream and the accents, the pale nut and lever on ink. The legends and a plain `<label>` take the module’s text roles; space levers about a collar apart.',
      },
      { id: 'lever-switch/disabled', title: 'Disabled and read-only', description: 'Neither leans when pressed. A disabled lever fades; its light keeps its state.' },
      {
        id: 'lever-switch/invalid',
        title: 'Invalid, in a field',
        description:
          'When the field is invalid (inside `Field`, or with `aria-invalid`), the collar gains a two-tone danger edge: a pale line inside and a deep red outside, so one of them stands out on every module tone, on glass and on the canvas. The field shows its icon and message.',
      },
    ],
    accessibility: [
      <>
        It has <code>role=&quot;switch&quot;</code> and <code>aria-checked</code>, like <code>Switch</code>. <Kbd>Space</Kbd> switches it; the arrow keys do nothing.
      </>,
      'It has no text of its own: name it by wrapping it in a `Label`, or with a `Field.Label`. The legends are drawing and are not read; the label names the setting.',
      'On and off are shown by the lever’s direction, then by which legend is in the text colour, then by the light, so the state is not carried by colour.',
      'Under reduced motion the lever jumps to its other side.',
    ],
    notes: [
      'In a settings row of a glass form, or a panel header, use `Switch`: the lever is tall. To pick one of a few named settings, use a `RadioGroup`, or a `RotarySelector` on a module panel.',
      'Up is always on, in every theme and in right-to-left; there is no prop to invert it. Only the light follows the writing direction.',
      'There is one size and one finish, no tones, and no three-position or spring-return lever. A click anywhere on it toggles it; it cannot be dragged.',
    ],
  },
  {
    slug: 'menubar',
    name: 'Menubar',
    folder: 'Menubar',
    base: { name: 'Menubar', slug: 'menubar' },
    description: 'A row of menus that stays on screen, as at the top of a desktop application: a glass surface pill of triggers, each opening a list of actions on floating glass.',
    hero: { id: 'menubar/default', title: 'Default' },
    usage: 'menubar/usage',
    examples: [
      {
        id: 'menubar/checkbox-and-radio',
        title: 'Checkbox and radio items',
        description: 'The menus take the same items as `DropdownMenu`: a `CheckboxItem` shows a check when on, the `RadioItem`s of a `RadioGroup` show a dot on the chosen one, and a `GroupLabel` names each set.',
      },
      {
        id: 'menubar/submenu',
        title: 'Submenu',
        description: 'A `SubmenuRoot` holds a `SubmenuTrigger` and its own `Popup`, which opens beside the item.',
      },
      {
        id: 'menubar/vertical',
        title: 'Vertical',
        description: 'With `orientation="vertical"`, the triggers stack in a column on the panel corner, the up and down arrows move between them, and each menu opens beside its trigger.',
      },
      {
        id: 'menubar/disabled',
        title: 'Disabled',
        description: '`disabled` on a `Menubar.Menu` fades its trigger and keeps it from opening; on an item, it fades the item. `disabled` on `Root` turns off every menu.',
      },
    ],
    accessibility: [
      'Base UI gives the bar the `menubar` role, each trigger the `menuitem` role, and the menus and their items their roles and states.',
      <>
        <Kbd>Tab</Kbd> reaches the bar once; <Kbd>←</Kbd> <Kbd>→</Kbd> (<Kbd>↑</Kbd> <Kbd>↓</Kbd> when vertical), <Kbd>Home</Kbd> and <Kbd>End</Kbd> move between the triggers. <Kbd>Enter</Kbd>, <Kbd>Space</Kbd> or <Kbd>↓</Kbd> opens a menu; while one is open, moving along the bar opens the next one, and <Kbd>Esc</Kbd> closes it and returns focus to its trigger.
      </>,
      'Name the bar with `aria-label` when the page has more than one.',
      'The trigger of the open menu sits on a raised plate with an edge, checked items show a check or a dot, and the highlighted item a marker at its leading edge, so none of these relies on colour.',
      'The bar is modal by default: while a menu is open, the rest of the page does not take the pointer. Under reduced motion, menus appear and disappear at once.',
    ],
    notes: [
      'The menu parts (`Popup`, `Item`, `CheckboxItem`, `SubmenuRoot`…) are `DropdownMenu`’s own, with the same props and `fader-dropdown-menu-*` class names.',
      'In a right-to-left app, wrap the bar in `DirectionProvider` so that the menus and submenus follow the reading direction.',
      'There are no sizes, no icon-only style for the triggers and no keyboard-shortcut slot in the items.',
    ],
  },
  {
    slug: 'native-select',
    name: 'NativeSelect',
    folder: 'NativeSelect',
    base: { name: 'Field', slug: 'field' },
    description: 'The browser’s own select, drawn as an inset glass field with a chevron at its end.',
    hero: { id: 'native-select/default', title: 'Default' },
    usage: 'native-select/usage',
    examples: [
      {
        id: 'native-select/placeholder',
        title: 'Placeholder',
        description: 'An option with `value=""` stands for “nothing chosen yet” and shows in muted text while it is chosen. Make it `disabled` so it is not offered again.',
      },
      { id: 'native-select/sizes', title: 'Sizes', description: 'The same heights as `Input` and `Select.Trigger`; the text stays body size.', stack: true },
      { id: 'native-select/groups', title: 'Groups', description: 'Group options with native `<optgroup>` elements.' },
      {
        id: 'native-select/in-field',
        title: 'In a field',
        description: 'Inside `Field`, `Field.Label` is a real label for the select, and the field’s description, states and validation (`required`) apply to it.',
      },
      { id: 'native-select/invalid', title: 'Invalid' },
      { id: 'native-select/disabled', title: 'Disabled' },
    ],
    accessibility: [
      'It is a native `<select>`: its keyboard, typeahead and touch behaviour are the browser’s, and the list that opens is the browser’s or the system’s own menu.',
      'Name it with a `Field.Label`, a `Label` linked with `htmlFor`, or an `aria-label`.',
      'The chevron is decoration, hidden from assistive technology. An error is shown by the field’s text and the danger edge.',
    ],
    notes: [
      'The list that opens cannot be glass. The select sets `color-scheme`, so browsers draw it light or dark with the theme. Option colours apply in Chromium and Firefox on Windows and Linux; macOS, iOS and Android menus follow only the scheme.',
      '`className` and `style` go on the outer box: set the width there. Every other prop goes to the `<select>`, which carries the state attributes.',
      'One choice only: `multiple` and the native `size` attribute are not supported, and a native select has no read-only state.',
      'For a list drawn on floating glass, use `Select`; to narrow a long list by typing, `Combobox`.',
    ],
  },
  {
    slug: 'otp-input',
    name: 'OtpInput',
    folder: 'OtpInput',
    base: { name: 'OTP Field', slug: 'otp-field' },
    description: 'A row of single-character boxes in inset glass, for a one-time code or a PIN.',
    hero: { id: 'otp-input/default', title: 'Default' },
    usage: 'otp-input/usage',
    examples: [
      {
        id: 'otp-input/separator',
        title: 'With a separator',
        description: '`OtpInput.Separator` draws a short dash between two groups of boxes. `validationType="alphanumeric"` takes letters as well as digits.',
      },
      { id: 'otp-input/sizes', title: 'Sizes', description: 'The size sets the side of each box and the size of its character.', stack: true },
      { id: 'otp-input/masked', title: 'Masked', description: '`mask` hides the characters, as in a password field.' },
      { id: 'otp-input/invalid', title: 'Invalid', description: 'The field’s `invalid` state colours the edge of every box and shows the error text.' },
      {
        id: 'otp-input/disabled',
        title: 'Disabled and read-only',
        description: 'A disabled row fades as a whole. Read-only boxes sit on the surface tint and keep their edge.',
        stack: true,
      },
    ],
    accessibility: [
      <>
        Base UI makes the row a <code>group</code> of text boxes with one tab stop. Typing fills a box and moves to the next, pasting fills them all, <Kbd>Backspace</Kbd> clears and moves back, and the arrow keys,{' '}
        <Kbd>Home</Kbd> and <Kbd>End</Kbd> move between boxes.
      </>,
      'Name it with a `Field.Label` in a `Field.Root`, or a `<label>` whose `htmlFor` matches the root’s `id`: the label names the group and the first box. The other boxes are named “Character 2 of 6” and so on; pass `aria-label` to each of them to translate it.',
      'The first box asks the browser for a one-time code (`autoComplete="one-time-code"`), so phones can offer the code from a message.',
      'An error is shown by the error text and the danger edge of every box, not by colour alone.',
    ],
    notes: [
      '`length` is required: render exactly that many `OtpInput.Input`.',
      'Digits only by default; `validationType` also takes `alpha`, `alphanumeric` and `none`, and `normalizeValue` can change what is typed (to upper case, for example).',
      '`onValueComplete` fires once every box is filled; `autoSubmit` submits the form at that moment.',
    ],
  },
  {
    slug: 'navigation-menu',
    name: 'NavigationMenu',
    folder: 'NavigationMenu',
    base: { name: 'Navigation Menu', slug: 'navigation-menu' },
    description: 'Links to the sections of a site, as in its header: a glass surface pill of triggers and links, each trigger opening a panel of links on floating glass.',
    hero: { id: 'navigation-menu/default', title: 'Default' },
    usage: 'navigation-menu/usage',
    examples: [
      {
        id: 'navigation-menu/two-columns',
        title: 'Two columns',
        description: '`columns={2}` on `Content` lays its links out in two columns. A `description` under each label says what the page holds.',
      },
      {
        id: 'navigation-menu/current-page',
        title: 'Current page',
        description: '`active` on a `Link` marks the page you are on: Base UI sets `aria-current="page"`, and the link sits on a raised plate with an edge, on the bar or in a panel.',
      },
      {
        id: 'navigation-menu/vertical',
        title: 'Vertical',
        description: 'With `orientation="vertical"`, the items stack in a column on the panel corner, the up and down arrows move between them, and each panel opens beside its trigger.',
      },
    ],
    accessibility: [
      'The root is a `<nav>` landmark; name it with `aria-label` when the page has more than one. The bar is a list, and each trigger a button with `aria-expanded`.',
      <>
        <Kbd>Tab</Kbd> reaches the bar; <Kbd>←</Kbd> <Kbd>→</Kbd> (<Kbd>↑</Kbd> <Kbd>↓</Kbd> when vertical) move between its items. <Kbd>Enter</Kbd>, <Kbd>Space</Kbd> or <Kbd>↓</Kbd> (<Kbd>→</Kbd> when vertical, <Kbd>←</Kbd> right to left) opens a panel, and <Kbd>Tab</Kbd> moves into it, where the arrow keys also move between the links; <Kbd>Esc</Kbd> closes it and returns focus to its trigger.
      </>,
      'The trigger of the open panel sits on a raised plate and its chevron turns; the current page has an edge around its plate; the highlighted link in a panel has a marker at its leading edge. None of these relies on colour alone.',
      'A link’s `description` is part of its accessible name, so keep it short.',
      'Panels also open on hover; under reduced motion, they appear, move and resize at once.',
    ],
    notes: [
      'Put one `NavigationMenu.Popup` inside `Root`, after the `List`: it holds whichever panel is open, and slides from one trigger to the next, resizing to the new panel.',
      'In a right-to-left app, wrap the menu in `DirectionProvider` so that the panel and the vertical chevrons follow the reading direction.',
      'With a client-side router, render your router’s link through `Link` (`render`) and pass `closeOnClick` so the panel closes when the page changes.',
      'In a vertical menu the chevrons point to the inline end, the popup’s default side; they do not follow another `side` on `Popup`, nor a flip near the screen’s edge.',
      'There is no arrow, no backdrop, no menu nested inside a panel, no sizes and no custom chevron.',
    ],
  },
  {
    slug: 'option-row',
    name: 'OptionRow',
    folder: 'OptionRow',
    base: { name: 'Field', slug: 'field' },
    description:
      'One radio or one checkbox presented as a whole row, with a title and a line of description. A selected row takes the lilac plate, a lilac edge and four corner brackets, on top of the control’s own mark.',
    hero: { id: 'option-row/default', title: 'Default' },
    usage: 'option-row/usage',
    examples: [
      {
        id: 'option-row/checkboxes',
        title: 'Checkboxes',
        description: 'A checkbox row stands alone, in a `Field.Root` of its own, and is its own tab stop. Keep rows at least half the body text size apart (the gap of a `RadioGroup`), so the brackets of two selected rows do not touch.',
      },
      { id: 'option-row/title-only', title: 'Title only', description: '`OptionRow.Description` is optional.' },
      {
        id: 'option-row/disabled',
        title: 'Disabled',
        description: '`disabled` on a row, on its control or on the group fades the whole row. A disabled selected row keeps its plate, mark and brackets.',
      },
      {
        id: 'option-row/invalid',
        title: 'Invalid, in a field',
        description: 'In an invalid `Field` (or with `aria-invalid` on the control), each row’s edge takes the danger text shade. Put the message under the group.',
      },
    ],
    accessibility: [
      'The row adds no role. Role, state and name come from the `Radio` or the `Checkbox` it holds: `OptionRow.Title` is its label and its name, and `OptionRow.Description` is its description (`aria-describedby`), not part of the name.',
      <>
        The keyboard is the control’s: in a <code>RadioGroup</code>, <Kbd>Tab</Kbd> enters and leaves the group and the arrow keys move the choice; a checkbox row is its own tab stop and <Kbd>Space</Kbd> toggles it. The focus ring
        goes round the whole row, in place of the brackets while it shows.
      </>,
      'A click or a tap anywhere on the row acts on the control: the title’s label covers the row.',
      'Selection is never carried by the tint or the brackets alone: the control’s filled mark and the row’s edge, at 3:1 against the surface, carry it. The brackets are decoration, hidden from assistive technology and not drawn in forced colours, where a selected row has a thicker edge.',
      'Name the group: the `Field.Label` of the field around a `RadioGroup` (or `aria-label` on the group), or `role="group"` with a name around checkbox rows.',
    ],
    notes: [
      'Put the control first, then the title, then the description. The control is an ordinary `Radio` or `Checkbox` and takes its usual props.',
      'It is for a short list of options that each need a description: a plan among plans, a method among methods. A plain `Radio` or `Checkbox` in a `Label` stays the default.',
      'It is built on Base UI’s `Field.Item`, and like it must sit in a `Field.Root`: around the `RadioGroup`, where the field also carries the group’s label and its error message, or around each checkbox row. Without fader-ui’s `Field.Root` around it the row throws, and in development the error says so by name. Each row is its own naming scope, and `disabled` on `OptionRow.Root` disables its control.',
      'An indeterminate checkbox is not checked: its row stays at rest. There are no sizes or variants, no trailing slot, and no brackets on anything else: menu, select and table rows, tabs and segments keep their own cues.',
    ],
  },
  {
    slug: 'pad',
    name: 'Pad',
    folder: 'Pad',
    base: { name: 'Toggle', slug: 'toggle' },
    description: 'A square backlit pad that lights from within when it is struck, like a pad on a sampler: momentary, it fires on each strike and its light dies away; latching, it stays lit while on.',
    hero: { id: 'pad/states', title: 'States' },
    usage: 'pad/usage',
    examples: [
      {
        id: 'pad/latching',
        title: 'Latching',
        description: '`mode="latching"` makes it an on/off button that sits lower and stays lit while on. Use `pressed` with `onPressedChange`, or `defaultPressed`.',
      },
      { id: 'pad/tones', title: 'Tones', description: '`tone` picks the light: the warm `on` light (default), `orange` or `lilac`. Unlit, every pad is the same dark face.' },
      { id: 'pad/no-legend', title: 'Without a legend', description: 'A pad with no legend needs an `aria-label` that says what it does or plays.' },
      { id: 'pad/sizes', title: 'Sizes', description: 'It is sized from the surrounding text: set `font-size` to resize it. The face is four times the font size, and never under 24 px.' },
      {
        id: 'pad/on-module',
        title: 'On a module',
        description:
          'Its usual place. The dark rim separates the well from pale and accent panels, the pale edge line from ink. A lit pad tints the panel just round its well: keep text at least three quarters of the font size away from the well, or the halo can take it below 4.5:1 (muted text on ink is the closest case).',
      },
      { id: 'pad/disabled', title: 'Disabled', description: 'A disabled pad fades and does not move or light when pressed; a latched one keeps its light, dimmed.' },
    ],
    accessibility: [
      <>
        Momentary, it is a plain button with no pressed state, even while held: its light is feedback. Latching, it is a toggle button with <code>aria-pressed</code>. <Kbd>Space</Kbd> holds it down and activates it on
        release; <Kbd>Enter</Kbd> activates it at once with a short strike, so every activation lights the pad. A held Enter repeats: each repeat fires (or toggles) and relights the pad, which does not stay down.
      </>,
      'It activates on release, as every button does: a press that slides off the pad is cancelled, and the pad rises and goes dark.',
      'The legend is the accessible name; without one, pass an `aria-label`. Name what it does or plays (“Kick”, “Mute drums”), not its colour or position.',
      'A latched pad sits lower and is lit, and lit and unlit differ by brightness, so the state is not carried by colour. In forced colours, a lit pad is filled with the system highlight colour.',
      'A lit pad’s halo tints the surface round its well: keep text at least three quarters of the font size away from the well, so it stays at 4.5:1.',
      'Under reduced motion the face changes height without travel and the light goes out without the afterglow; a strike from Enter still shows the lit pad for the length of a press.',
    ],
    notes: [
      'A momentary pad is built on Base UI’s Button and a latching pad on its Toggle; each forwards the rest of that part’s props.',
      'For an option on a panel, use `Keycap`; for an ordinary action, `Button`; for a setting, `Switch`.',
      'It does not fire on pointer down, does not measure velocity or pressure, and cannot be lit by the app without a strike. There is no grid of pads, no status or custom colour, and no icon on the face.',
    ],
  },
  {
    slug: 'photo',
    name: 'Photo',
    folder: 'Photo',
    description: 'An image your app supplies, shown as a physical object: a print on white paper held by tape, or a picture on an old screen with fine horizontal scanlines.',
    hero: { id: 'photo/default', title: 'Default' },
    usage: 'photo/usage',
    examples: [
      { id: 'photo/tape', title: 'Tape', description: '`tape` holds a print with one strip across the `top` (default), a strip across each top corner (`corners`), or `none`.' },
      {
        id: 'photo/tilt',
        title: 'Tilt',
        description: '`tilt` turns the whole print a little to the `left` or `right`. Every print keeps the same room on all sides for its tape, tilt and shadow, so prints line up in a grid. The tilt does not mirror right to left.',
      },
      {
        id: 'photo/ratio',
        title: 'Ratio',
        description: '`ratio` is the window’s width over its height, 1 for a print and 4 / 3 for a screen by default. The image covers the window, centred and cropped; pass the image’s own ratio to keep all of it.',
      },
      {
        id: 'photo/screen',
        title: 'Screen',
        description: '`variant="screen"` lays fine, static scanlines over the picture. `bezel` frames it in thick ink, so it stands out on any surface. When an image loads, the screen switches on: the picture opens from a thin bright line.',
      },
      { id: 'photo/on-module', title: 'On a module', description: 'A print looks taped to the panel; a screen’s caption takes the module’s text colour.' },
      {
        id: 'photo/failed',
        title: 'Failed image',
        description: 'If the image fails, the window keeps its empty look (blank paper, or a dark screen) and shows the alt text, never the browser’s broken-image icon.',
      },
    ],
    accessibility: [
      'The `<img>` is named by `alt`, which the types require. Describe the picture, not its frame: never “photo of” or “TV screen”. Pass `alt=""` for a decorative image.',
      'With a `caption`, the root is a `<figure>` named by its `<figcaption>`. Let the alt say what is in the picture and the caption add who, when or where, without repeating each other.',
      'If the image fails, the hidden `<img>` loses its name, so the visible alt text in the window takes it over as an image: one element carries the name at every moment.',
      'It is not focusable and has no interaction. To make a photo a link, wrap it in one: the link brings the name, the focus ring and the keyboard.',
      'The paper, tape, shadow, bezel and scanlines are hidden from assistive technology. Under more contrast, a screen drops its scanlines; in forced colours they all disappear and the window gets a system-colour border.',
      'The switch-on plays once per image, at most three times a second, and never under reduced motion. The scanlines never move. They lower a picture’s fine detail, so do not use a screen for a chart or a screenshot of text.',
    ],
    notes: [
      'There is no size prop: a photo takes the width it is given, and its border, margins, tape and bezel are ratios of it. A photo nothing sizes (a flex item without a width) is 16rem wide (`--fader-photo-inline-size`).',
      'It renders one native `<img>` and never fetches, decodes or caches the image itself. `srcSet`, `sizes`, `loading`, `decoding`, `width`, `height`, `crossOrigin`, `onLoad` and `onError` go to the `<img>`; everything else goes to the root.',
      '`data-status` on the root is `loading`, `loaded` or `error`. There is no retry, no blur-up placeholder, no lightbox and no colour filter on the image.',
      '`tape` and `tilt` are ignored on a screen, and `bezel` on a print.',
    ],
  },
  {
    slug: 'popover',
    name: 'Popover',
    folder: 'Popover',
    base: { name: 'Popover', slug: 'popover' },
    description: 'A panel of floating glass that opens next to its trigger on press, for a few controls or a short explanation that should not leave the page.',
    hero: { id: 'popover/default', title: 'Default' },
    usage: 'popover/usage',
    examples: [
      {
        id: 'popover/with-arrow',
        title: 'With an arrow',
        description: '`Popover.Arrow` adds a glass point aimed at the trigger. `side` on the positioner chooses where the popup opens (`bottom` by default); it flips when there is no room.',
      },
      { id: 'popover/with-form', title: 'With a form', description: 'A few controls, and a `Popover.Close` rendered as a button.' },
    ],
    accessibility: [
      'The popup is a `dialog`, named by `Popover.Title` and described by `Popover.Description`. Without a title, give `Popover.Popup` an `aria-label`.',
      <>
        Opening moves focus into the popup. <Kbd>Esc</Kbd> or a press outside closes it, and focus returns to the trigger.
      </>,
      'When nothing inside can take focus, the popup takes it, shows the focus ring, and the arrow keys scroll its content.',
      'A `modal` popover traps focus only when it contains a `Popover.Close`.',
      'Under reduced motion it appears and disappears at once.',
    ],
    notes: [
      '`Popover.Trigger` and `Popover.Close` have no style of their own: render a `Button` through them.',
      'The popup grows up to `--fader-popover-max-inline-size` and never past the room beside the trigger; taller content scrolls. Its children sit in an inner box, `fader-popover-content`: `className` styles the panel, not that box.',
      '`openOnHover` is passed to Base UI, but has no styles or examples of its own. For a preview of what a link leads to, shown on hover or focus, use `HoverCard`, which shares the popover’s floating glass.',
      'In a right-to-left app, wrap the positioner in `DirectionProvider` so that `inline-start`, `inline-end`, `start` and `end` follow the reading direction.',
      'For a hint shown on hover or focus, use `Tooltip`.',
    ],
  },
  {
    slug: 'progress',
    name: 'Progress',
    folder: 'Progress',
    base: { name: 'Progress', slug: 'progress' },
    description: 'An instrument progress bar: an accent fill along a dark groove that shows how far a task has gone, or a travelling segment while it cannot tell.',
    hero: { id: 'progress/default', title: 'Default' },
    usage: 'progress/usage',
    examples: [
      {
        id: 'progress/formatted',
        title: 'Formatted value',
        description: '`formatValue` gives the readout and the screen-reader value the same text. It gets the value clamped to `min`–`max`, as the fill does.',
      },
      { id: 'progress/tones', title: 'Tones', description: '`tone` picks the fill’s accent material: `orange` (default), `lilac`, `teal` or `coral`.' },
      {
        id: 'progress/indeterminate',
        title: 'Indeterminate',
        description: 'With a `null` value, a short segment travels along the groove and the readout is empty. Under reduced motion it is a still, dashed fill instead.',
      },
      { id: 'progress/live', title: 'Changing value', description: 'A change of value slides the fill’s end (at once under reduced motion). The label says when the work is done.' },
    ],
    accessibility: [
      'It is a `progressbar` with `aria-valuenow`, and the text from `formatValue` as `aria-valuetext` (a percentage without it).',
      '`Progress.Label` names it. Say what is being done (“Uploading files”): for an indeterminate bar, that is the only state there is.',
      'A progress bar is not a live region, so screen readers do not reliably announce its changes. When the end matters, say it in a status region too, such as an `Alert` with `role="status"` or a `Toast`.',
    ],
    notes: ['Horizontal only. There are no sizes, buffer value, vertical bar or label below the bar.', 'The groove and fill are the slider’s, with the same tones.'],
  },
  {
    slug: 'rack',
    name: 'Rack',
    folder: 'Rack',
    description: 'A chassis that holds module panels and makes them read as one device: a recessed tray, in a frame of rails with a screwed-in rack ear on each side, or alone without ears.',
    hero: { id: 'rack/cells', title: 'Shares and stacks' },
    usage: 'rack/usage',
    examples: [
      { id: 'rack/mixer', title: 'Mixer', description: 'A rack that is a major part of the page, rendered as a named `section`, with its row named as a group.' },
      { id: 'rack/stacked', title: 'Stacked', description: 'Modules placed directly in `Rack.Root` span the tray, one above another, a rack gutter apart (`--fader-rack-gutter`, also the tray’s padding).' },
      {
        id: 'rack/rows',
        title: 'Rows',
        description: 'In a `Rack.Row`, modules share the width equally and stretch to the tallest, so their footers line up. Rows and full-width modules mix in one rack.',
      },
      {
        id: 'rack/shares',
        title: 'Shares by span',
        description:
          'In a row, a `Rack.Cell` takes `span` shares of the width: here cells of 2 and 1, two thirds and one third. A module placed directly in the row counts as 1 too, but keeps its own padding and border on top of its share, so it comes out a little wider than a cell of 1: for exact shares, put every module of the row in a cell. A cell also stacks the modules it holds, which share its height, so a device can be a mosaic, as at the top of this page: a tall module, three shares wide, beside a stack of two. Whatever its span, a cell never gets narrower than about 12× the body text; cells that do not fit continue on a new line of the row.',
      },
      {
        id: 'rack/module-tones',
        title: 'Module tones',
        description:
          'Modules keep their own tone in a rack, in both themes; the chassis follows the theme. This sheet puts the accents side by side only to compare them: a real rack keeps them to about one module in three. The row wraps where a module would get narrower than about 12× the body text.',
      },
      { id: 'rack/without-ears', title: 'Without ears', description: '`ears={false}` leaves the tray alone, with its rim and no rails round it: for a showcase device, a rack in a narrow column, or several racks stacked.' },
      {
        id: 'rack/narrow',
        title: 'Narrow',
        description: 'Narrower than about 20× the body text, a rack leaves its ears and its rails out and looks as it does without ears. The width is its own, not the viewport’s. `data-ears` still follows the prop.',
      },
    ],
    accessibility: [
      <>
        The rack is a plain <code>div</code> with no role and no name: its modules carry the titles. When it is a major part of the page, render it as <code>&lt;section /&gt;</code> and name it with{' '}
        <code>aria-label</code> or <code>aria-labelledby</code>.
      </>,
      'A row that forms a meaningful bank can be given `role="group"` and a name.',
      'The ears, screws and engraved seams are decorative and hidden from assistive technology. The rack adds no keys: Tab moves through the instruments module by module, in source order, which is always the visual order.',
      'A `Rack.Cell` is a plain `div` with no role. Reading and Tab go through a row cell by cell from the inline start, and through a cell from top to bottom.',
      'Rows wrap and the ears drop out at narrow widths, so a rack scrolls only vertically on a 320 px wide screen: there, a row has one module or one cell per line, and a stack stays a stack.',
    ],
    notes: [
      'Put `Card` modules (`variant="module"`) in it. Glass cards, loose instruments, a rack in a rack and a rack in a module are not supported; a rack in a glass card is.',
      'A module with a width of its own opts out of the shares with `flex: none` on its own class. In a row that has cells, give it its own `min-inline-size` too, or it takes the module minimum. A `ChannelStrip` already does both: place it directly in a row, not in a cell.',
      'The screws stay quiet: everything drawn of a screw and its slot, their shadows included, stays under 3:1 against the ear, where every control has at least 3:1 against its panel.',
      'The rack fills its container’s width and measures itself for the narrow layout, so it has no width of its own: where its container sizes to its content (a flex row, an auto grid column, an inline block), give it one, such as `flex: 1` or `inline-size: 100%`.',
      'There are no rack units, fixed tracks, modules that span several rows, filler plates or chassis tones: a cell gives a module a share of its row and stacks modules inside one row.',
    ],
  },
  {
    slug: 'radio-group',
    name: 'RadioGroup',
    alsoExports: ['Radio'],
    folder: 'RadioGroup',
    base: { name: 'Radio', slug: 'radio' },
    description: 'A set of inset glass circles of which one can be chosen, stacked or in a row. `RadioGroup` holds the choice; each `Radio` is one option.',
    hero: { id: 'radio-group/default', title: 'Default' },
    usage: 'radio-group/usage',
    examples: [
      { id: 'radio-group/horizontal', title: 'Horizontal', description: '`orientation="horizontal"` lays the radios out in a row that wraps. The arrow keys move in both directions either way.' },
      {
        id: 'radio-group/controlled',
        title: 'Controlled',
        description: 'Use `value` with `onValueChange`, or `defaultValue`. Pass the value’s type (`RadioGroup<string>`) to type `onValueChange`.',
      },
      { id: 'radio-group/in-field', title: 'In a field', description: 'The field’s label names the group, and each option sits in a `Field.Item` with its own `Field.Label`.' },
      { id: 'radio-group/invalid', title: 'Invalid' },
      {
        id: 'radio-group/disabled',
        title: 'Disabled',
        description: '`disabled` on the group disables every radio; on a `Radio`, only that one. A label that wraps a disabled radio fades with it.',
      },
    ],
    accessibility: [
      <>
        It is a <code>radiogroup</code>: <Kbd>Tab</Kbd> enters and leaves it, the arrow keys move the choice, and <Kbd>Space</Kbd> chooses the focused radio.
      </>,
      'Name the group with `aria-label`, or with `Field.Label` in a field. Name each radio by wrapping it in a `Label` with its text; that label lays out as a row.',
      'In a field, put each option in a `Field.Item`. Without it, the group and its radios share one naming scope and take each other’s names.',
      'A chosen radio is filled and shows a dot, so the choice is not carried by colour.',
    ],
    notes: [
      'In a field, the group’s `Field.Label` is a native label that points at no input, so clicking it does nothing.',
      'In a right-to-left page, Left and Right follow `DirectionProvider`, not a bare `dir` attribute; `DirectionProvider` sets both.',
      '`Radio` lives in RadioGroup’s folder, so its class is `fader-radiogroup-radio`. There are no sizes. For options that each need a line of description, put each `Radio` in an `OptionRow`.',
      'On a module panel, a `RotarySelector` offers the same kind of choice as a rotary switch.',
    ],
  },
  {
    slug: 'rotary-selector',
    name: 'RotarySelector',
    folder: 'RotarySelector',
    base: { name: 'Radio Group', slug: 'radio-group' },
    description: 'A rotary switch that clicks between a few named positions, such as Off, Low, Mid and High, with the knob’s aluminium cap and one tick per position. It is a radio group: one position is always selected, and the choice applies at once.',
    hero: { id: 'rotary-selector/default', title: 'Default' },
    usage: 'rotary-selector/usage',
    examples: [
      {
        id: 'rotary-selector/positions',
        title: 'Positions',
        description: 'Two to eight positions, an eighth of a turn apart and centred on the top; seven fill the knob’s arc and eight sit a little closer. Without `value` or `defaultValue`, the first enabled position is selected.',
      },
      { id: 'rotary-selector/controlled', title: 'Controlled', description: 'Use `value` with `onValueChange`, or `defaultValue`. The values can be of any type.' },
      { id: 'rotary-selector/on-module', title: 'On a module', description: 'The ticks, legends and label take the module’s text roles; the cap and collar look the same on every surface.' },
      {
        id: 'rotary-selector/disabled',
        title: 'Disabled and read-only',
        description: '`disabled` on a position fades it and the cap skips it; on the selector, the dial fades. A read-only selector does not turn.',
      },
      {
        id: 'rotary-selector/invalid',
        title: 'Invalid, in a field',
        description:
          'Inside `Field`, the field’s label names the group. When the field is invalid (or with `aria-invalid`), the collar gains `LeverSwitch`’s two-tone danger edge: a pale line inside and a deep red outside, so one of them stands out on any surface.',
      },
    ],
    accessibility: [
      <>
        It is a <code>radiogroup</code> with one <code>radio</code> per position: <Kbd>Tab</Kbd> enters and leaves it, <Kbd>→</Kbd> <Kbd>↓</Kbd> select the next position (clockwise) and <Kbd>←</Kbd> <Kbd>↑</Kbd> the previous one, wrapping round at the ends. Disabled positions are skipped.
      </>,
      'Each legend is its position’s name, so it must make sense read aloud (“Low”, not “LO”). Name the group with `label`, `aria-label`, or a `Field.Label`.',
      'The selected position is shown by the pointer’s angle against the ticks, then by its legend’s weight, then by its colour.',
      'The focus ring goes round the whole dial. In read-only, the arrows move focus without selecting, and the ring then goes round the focused position.',
      'Under reduced motion the cap jumps to its new position.',
    ],
    notes: [
      'Drag the cap up or right to turn it clockwise, down or left to turn it back: it clicks to the next position about every 32 px and stops at the ends. Clicking a legend or its tick selects it; a click on the cap does nothing.',
      'For a continuous value use `Knob`; for the same choice in an ordinary form use `RadioGroup`, and use `Select` for more than eight options or long names.',
      'There is one size and one finish. Legends are one short word each, upright; there are no icons, lights per position or custom angles. The drawing does not mirror in right-to-left: clockwise is always next.',
    ],
  },
  {
    slug: 'scroll-area',
    name: 'ScrollArea',
    folder: 'ScrollArea',
    base: { name: 'Scroll Area', slug: 'scroll-area' },
    description: 'A box whose content scrolls behind thin pill scrollbars that show on hover, while scrolling and on keyboard focus, with content fading out at the edges it continues past.',
    hero: { id: 'scroll-area/default', title: 'Default' },
    usage: 'scroll-area/usage',
    examples: [
      {
        id: 'scroll-area/horizontal',
        title: 'Horizontal',
        description: 'A `ScrollArea.Scrollbar` with `orientation="horizontal"` runs along the bottom. `scrollbars="always"` on the root keeps the bars on screen.',
      },
      { id: 'scroll-area/both-axes', title: 'Both axes', description: 'Two scrollbars, and a `ScrollArea.Corner` where they meet so neither runs under the other.' },
      { id: 'scroll-area/on-glass', title: 'On glass', description: 'In a glass card, named by the card’s title with `aria-labelledby`.' },
    ],
    accessibility: [
      <>
        While its content overflows, the viewport is in the tab order, so the keyboard can scroll it: the arrow keys, <Kbd>Page Up</Kbd>, <Kbd>Page Down</Kbd>, <Kbd>Home</Kbd>, <Kbd>End</Kbd> and{' '}
        <Kbd>Space</Kbd>. Content that fits leaves it out of the tab order.
      </>,
      'Name the viewport with `aria-label` or `aria-labelledby`. A named viewport is a `region`, so a screen reader announces its name when it takes focus; an unnamed one has no role.',
      'The focus ring goes round the whole area while the viewport has keyboard focus, and the scrollbars show.',
      'Scrolling stays native: wheel, touch, trackpad and the keyboard all work as on any scrolling box. The scrollbars are for the pointer: they take no focus.',
      'With the default `scrollbars="auto"`, the bars are hidden at rest. The edge fade still shows where content continues, without relying on colour. The thumb keeps 3:1 against the canvas and every glass tint.',
      'What the keyboard scrolls into view (a focused item and its ring) stops a fade’s length from the edge, so it is never drawn faded.',
      'Under reduced motion, the bars and the thumb change at once. In forced colours, the thumb is drawn in the system text colour, and in the highlight colour while active.',
    ],
    notes: [
      'Give the root a block size (or a maximum block size) and an inline size where needed; the viewport fills it.',
      'The scrollbars float over the content’s inline end and bottom edges, and `ScrollArea.Content` adds no padding: leave room there when text runs to the edge.',
      'The fade is a mask on the viewport: glass inside a fading viewport blurs only what the viewport holds, not the page behind. Pass `fade={false}` to the viewport when that matters.',
      'In a right-to-left page, wrap the area in `DirectionProvider`: Base UI measures the inline overflow with it, and the fade follows.',
      'When a scrollbar appears or changes length (the `Corner` shortens both tracks, for example), the viewport gets an extra `scroll` event that does not move it, so that Base UI places the thumbs again. `onScroll` on the viewport does not see it; a capture or native listener does.',
      'The thumb is thinner than the minimum target size: dragging it is a shortcut, and every scroll it does can also be done with the wheel, touch or the keyboard.',
    ],
  },
  {
    slug: 'select',
    name: 'Select',
    folder: 'Select',
    base: { name: 'Select', slug: 'select' },
    description: 'A field that opens a list of options on floating glass, to choose one.',
    hero: { id: 'select/default', title: 'Default' },
    usage: 'select/usage',
    examples: [
      { id: 'select/sizes', title: 'Sizes', description: '`size` on `Select.Trigger` sets the height and padding, as on `Input`; the text stays body size.', stack: true },
      {
        id: 'select/groups',
        title: 'Groups',
        description: '`Select.Group` with a `Select.GroupLabel` names a set of options, and `Select.Separator` draws a hairline. A `disabled` item fades and cannot be chosen.',
      },
      {
        id: 'select/in-field',
        title: 'In a field',
        description: 'Inside `Field.Root`, name the select with `Select.Label` rather than `Field.Label`. `Field.Description` and `Field.Error` link to the trigger.',
      },
      { id: 'select/invalid', title: 'Invalid' },
      {
        id: 'select/disabled',
        title: 'Disabled and read-only',
        description: 'A disabled field fades the label and trigger. A read-only select keeps its edge on the surface tint: the list opens, but nothing can be chosen.',
      },
    ],
    accessibility: [
      <>
        Base UI gives the trigger, the list and its options their roles and keyboard: the arrow keys move through the options, typing jumps to a match, <Kbd>Enter</Kbd> chooses, and <Kbd>Esc</Kbd> closes the list and
        returns focus to the trigger.
      </>,
      '`Select.Label` names the trigger. It is not a native label: a click on it focuses the trigger without opening the list.',
      'The chosen option shows a check. The highlighted option sits on a raised plate with a marker at its leading edge. Neither relies on colour alone.',
    ],
    notes: [
      'Pass `items` to `Select.Root` (a list of `{ value, label }` or a value-to-label map) so that `Select.Value` shows the chosen label rather than the raw value.',
      'The list opens below the trigger, at least as wide as it, lined up with its start. These are fader-ui’s defaults, not Base UI’s: `alignItemWithTrigger` turns on the mode where the chosen item sits over the trigger.',
      '`Select.Popup` holds Base UI’s portal, positioner, popup and list, and takes the positioner’s placement props (`side`, `align`, `sideOffset`…) and the portal’s `container`.',
      'In a right-to-left app, wrap the popup in `DirectionProvider` so that `inline-start`, `inline-end`, `start` and `end` follow the reading direction.',
      '`multiple` is passed to Base UI but has no styles of its own. There are no scroll arrows and no arrow. To narrow the options as the user types, use `Combobox`; for the browser’s own menu, use `NativeSelect`.',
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
    slug: 'skeleton',
    name: 'Skeleton',
    folder: 'Skeleton',
    description: 'A placeholder in the shape of content that is still loading: the surface’s muted text colour, ghosted, with a faint light band crossing it now and then.',
    hero: { id: 'skeleton/default', title: 'Default' },
    usage: 'skeleton/usage',
    examples: [
      {
        id: 'skeleton/shapes',
        title: 'Shapes',
        description: '`text` (default) is one line of the surrounding text; `block` is an image or a panel, 16:9; `circle` is an avatar or an icon, a control’s height across. Size them with `className` or `style`.',
      },
      { id: 'skeleton/matches-text', title: 'Matches the text', description: 'A `text` skeleton is as tall as its line box, so a stack of them takes the height the lines will take.' },
      { id: 'skeleton/in-card', title: 'In a card', description: 'The card is marked `aria-busy`, and a `Spinner` with a label says what is loading.' },
      { id: 'skeleton/on-module', title: 'On a module', description: 'The shape takes the muted text colour of the surface it sits on, so it reads on glass, the canvas and every module tone.' },
    ],
    accessibility: [
      'It is decoration, hidden from assistive technology (`aria-hidden`).',
      'Mark the region that is loading with `aria-busy="true"`, and set it back to `false` when the content arrives. To announce the wait, add a status message there too, such as a `Spinner` with a `label`.',
      'Under reduced motion the band is removed and the shape stays still. In forced colours the shape is drawn in the system’s grey text colour.',
    ],
    notes: [
      'Its colour is the surface’s muted text, ghosted (`--fader-opacity-skeleton`), not an inset glass tint, so that a module holding one looks the same in both themes. On dark glass the shape reads lighter than the glass.',
      'There is no `lines` prop, `render` prop or wrapper that swaps the content in: compose skeletons as above.',
    ],
  },
  {
    slug: 'slider',
    name: 'Slider',
    folder: 'Slider',
    base: { name: 'Slider', slug: 'slider' },
    description: 'A horizontal instrument slider: a dark groove, a fill in an accent material (orange by default) and a small cream thumb. One value, or a range with two thumbs.',
    hero: { id: 'slider/default', title: 'Default' },
    usage: 'slider/usage',
    examples: [
      { id: 'slider/formatted', title: 'Formatted value', description: '`formatValue` gives the readout and the screen-reader value the same text.' },
      { id: 'slider/range', title: 'Range', description: 'Two thumbs. Give each its own name with `getAriaLabel`, since the formatted value no longer says which end it is.' },
      { id: 'slider/tones', title: 'Tones', description: '`tone` picks the fill’s accent material: `orange` (default), `lilac`, `teal` or `coral`. The thumb stays cream.' },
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
    notes: ['The slider is horizontal only. The thumb stays inside the groove at both ends.', 'For a vertical channel fader with a printed scale, use `Fader`.'],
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
        It is a <code>status</code> region whose text is <code>label</code> (“Loading” by default), hidden visually.
      </>,
      <>
        Screen readers do not reliably read a live region that appears already filled, so also set <code>aria-busy</code> on the region that is loading.
      </>,
      'Under reduced motion the ring stays still. In forced colours the dots take the system text colour, and the lit one the highlight colour and grows.',
    ],
  },
  {
    slug: 'switch',
    name: 'Switch',
    folder: 'Switch',
    base: { name: 'Switch', slug: 'switch' },
    description: 'An on/off switch for a setting that applies at once: a cream cap that slides along a sunken pill track, which fills with an accent material when on.',
    hero: { id: 'switch/states', title: 'States' },
    usage: 'switch/usage',
    examples: [
      { id: 'switch/tones', title: 'Tones', description: '`tone` picks the fill’s accent material: `orange` (default), `lilac`, `teal` or `coral`.' },
      { id: 'switch/with-light', title: 'With a light', description: '`light` adds a round light beside the track, lit while the switch is on.' },
      { id: 'switch/controlled', title: 'Controlled', description: 'Use `checked` with `onCheckedChange`, or `defaultChecked`.' },
      { id: 'switch/disabled', title: 'Disabled and read-only' },
      {
        id: 'switch/invalid',
        title: 'Invalid, in a field',
        description:
          'Inside `Field`, it follows the field’s invalid state and shows the message. The bezel gains `LeverSwitch`’s two-tone danger edge: a pale line and a deep red round it, so one of them stands out on every module and on glass.',
      },
    ],
    accessibility: [
      <>
        It has <code>role=&quot;switch&quot;</code> and <code>aria-checked</code>. <Kbd>Space</Kbd> switches it.
      </>,
      'It has no text of its own: name it by wrapping it in a `Label`, or with a `Field.Label`.',
      'On is shown by the cap’s position as well as the fill, so the state is not carried by colour. The light is decoration.',
    ],
    notes: ['For a setting that only applies when a form is submitted, use `Checkbox`. For a metal toggle lever on a hardware panel, use `LeverSwitch`.'],
  },
  {
    slug: 'table',
    name: 'Table',
    folder: 'Table',
    description: 'A table of data on a glass surface: rows separated by hairlines, the header row in caption style, and sideways scrolling when it is wider than its container.',
    hero: { id: 'table/default', title: 'Default' },
    usage: 'table/usage',
    examples: [
      {
        id: 'table/footer-and-row-headers',
        title: 'Footer and row headers',
        description: 'A `Table.Head` at the start of a body row names that row. `Table.Footer` holds totals after a hairline, in a heavier weight.',
      },
      {
        id: 'table/wide',
        title: 'Wide',
        description: 'A table wider than its container scrolls sideways inside it, and its columns fade out at the edge they continue past. The caption stays at the start.',
      },
    ],
    accessibility: [
      'Every part is the matching HTML table element (`table`, `caption`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`), so screen readers announce rows, columns and headers as for any table.',
      'Name the table with `Table.Caption`, or with `aria-label` or `aria-labelledby` on `Table.Root` when it has no visible caption.',
      '`Table.Head` sets `scope` from where it sits: `col` in `Table.Header`, `row` in the body and the footer. Pass `scope` for a header that spans a group of columns or rows.',
      <>
        While the table overflows its container, the box that scrolls it is in the tab order, so the keyboard can scroll it (the arrow keys, <Kbd>Page Up</Kbd>, <Kbd>Page Down</Kbd>, <Kbd>Home</Kbd>, <Kbd>End</Kbd>). It is a region
        named like the table, and shows the focus ring.
      </>,
      'The header row is muted caption text that keeps 4.5:1 on glass. A hovered row takes the raised tint, which is decoration only.',
      'Under reduced transparency, without background blur and in forced colours, the glass is opaque; in forced colours the separators and the border take the system colours.',
    ],
    notes: [
      'There is no sorting, row selection, pagination or virtualisation: render the rows you want, in the order you want. Put a button in a `Table.Head` to make a column sortable yourself, and set `aria-sort` on that `Table.Head`.',
      '`className` on `Table.Root` goes to the glass container, where you size the table. Every other prop goes to the `table` element.',
      'A maximum block size on the container makes the rows scroll too, but there is no sticky header: the caption and the header row scroll away with the rows.',
      'Use `align="end"` on the header and the cells of a column of numbers; figures are tabular, so digits line up.',
      'The table is its own glass surface: put it on the page or in a module, not inside a glass card.',
      'In a right-to-left page, wrap the table in `DirectionProvider`, as for `ScrollArea`, so the scrolling and the fade follow.',
    ],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    folder: 'Tabs',
    base: { name: 'Tabs', slug: 'tabs' },
    description: 'A row (or column) of text tabs, each showing its own panel; an underline slides to the active tab.',
    hero: { id: 'tabs/default', title: 'Default' },
    usage: 'tabs/usage',
    examples: [
      { id: 'tabs/with-icons', title: 'With icons', description: 'Icons are decoration: keep the text label.' },
      {
        id: 'tabs/vertical',
        title: 'Vertical',
        description:
          '`orientation="vertical"` puts the list beside the panels, and the underline becomes a bar along the active tab’s leading edge; the up and down arrows move between the tabs. A panel starts at the top of the list, so a card lines up with the first tab as it is; the example moves its line of text down onto the first tab’s label.',
      },
      { id: 'tabs/disabled', title: 'Disabled tab', description: 'A disabled tab fades and cannot be activated. It stays focusable, so the arrow keys still stop on it.' },
      { id: 'tabs/in-card', title: 'In a card', description: 'The usual setting. A panel has no surface of its own: put the content, or the tabs, in one.' },
    ],
    accessibility: [
      'Base UI gives the parts their roles (`tablist`, `tab`, `tabpanel`) and links each tab to its panel.',
      <>
        The arrow keys move focus between the tabs, <Kbd>Home</Kbd> and <Kbd>End</Kbd> go to the ends, and <Kbd>Enter</Kbd> or <Kbd>Space</Kbd> activates the focused tab. With <code>activateOnFocus</code>, focus alone
        activates it.
      </>,
      'Name the list with `aria-label` or `aria-labelledby` when the page has more than one.',
      'The active tab is underlined (in a vertical list, a bar along its leading edge), so the state is not carried by its tone: the other tabs are muted, and no label changes weight. Under reduced motion the underline jumps instead of sliding.',
      'A panel can take focus, and shows the focus ring then.',
    ],
    notes: [
      'The list draws the underline itself: there is no indicator part to add.',
      'Tabs have no bed and no plate. For a pill bed with a raised segment, use `ToggleGroup`.',
      'In a right-to-left page, the arrow keys follow `DirectionProvider`, not a bare `dir` attribute; `DirectionProvider` sets both.',
      'There are no sizes, panel animation or scrolling for a list that overflows.',
    ],
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    folder: 'Textarea',
    base: { name: 'Input', slug: 'input' },
    description: 'A multi-line text field in inset glass, the sibling of Input.',
    hero: { id: 'textarea/default', title: 'Default' },
    usage: 'textarea/usage',
    examples: [
      { id: 'textarea/sizes', title: 'Sizes', description: 'The same padding as `Input` of each size: with `rows={1}`, a textarea is as tall as the matching input.' },
      { id: 'textarea/in-field', title: 'In a field', description: 'Inside `Field`, it takes the field’s label, description, states and validation.' },
      { id: 'textarea/invalid', title: 'Invalid' },
      { id: 'textarea/disabled', title: 'Disabled and read-only', description: 'Disabled, it fades and cannot be resized. Read-only, it sits on the surface tint and keeps its edge.', stack: true },
    ],
    accessibility: [
      <>
        It is a native <code>&lt;textarea&gt;</code>: <Kbd>Enter</Kbd> inserts a new line.
      </>,
      'Every textarea needs a name: a `Field.Label`, a `Label` linked with `htmlFor`, or an `aria-label`.',
      'An error is shown by the field’s text and the danger edge, not by colour alone.',
    ],
    notes: [
      '`rows` (3 by default) sets the lines shown before it scrolls; the user can still drag it taller.',
      'It does not grow with its content. Where browsers support it, add `field-sizing: content` in your CSS.',
      'There is no character counter.',
    ],
  },
  {
    slug: 'toast',
    name: 'Toast',
    folder: 'Toast',
    base: { name: 'Toast', slug: 'toast' },
    description: 'Short messages on floating glass at an edge of the screen that go away by themselves, with a status icon, an optional action and a close button.',
    hero: { id: 'toast/default', title: 'Default' },
    usage: 'toast/usage',
    examples: [
      {
        id: 'toast/tones',
        title: 'Tones',
        description:
          'The toast’s `type` picks the tone: `success`, `warning` and `danger` put their icon on that status’s plate; any other type, or none, is a neutral note. Press several: they pile up, and spread out under the pointer.',
      },
      {
        id: 'toast/with-action',
        title: 'With an action',
        description: '`actionProps` gives `Toast.Action` its label and handler. The action does not close the toast by itself: call `close(id)` when it should.',
      },
      {
        id: 'toast/placement',
        title: 'Placement',
        description: '`placement` on the viewport: `top-start`, `top-center`, `top-end`, `bottom-start`, `bottom-center` or `bottom-end` (default). A stack at the top grows downwards.',
      },
      {
        id: 'toast/outside-react',
        title: 'From outside React',
        description: 'A manager from `Toast.createManager()`, given to the provider, adds toasts from code that is not a component.',
      },
    ],
    accessibility: [
      'The viewport is a polite live region named “Notifications” (rename it with `aria-label`): screen readers read each toast as it arrives, without moving focus. Each toast is a `dialog` named by its title and described by its description.',
      <>
        <Kbd>F6</Kbd> moves focus into the stack and back to where it was; <Kbd>Tab</Kbd> goes through the toasts and their buttons, and <Kbd>Esc</Kbd> closes the focused toast.
      </>,
      'While the pointer is over the stack or the keyboard is in it, the stack spreads out and every timer stops; they also stop while the window is in the background. Give a toast with an action a longer `timeout` (the Undo example stays 8 s), and one that needs an answer `timeout: 0`, so it waits.',
      'A status toast’s icon is named by its status (“Success”, “Warning”, “Error”); `iconLabel` on `Toast.Root` translates it, or hides it when the title already says it. Each tone also has its own icon shape.',
      'The close button is named “Close” (pass a translation as `aria-label`). While the stack is collapsed Base UI hides it from assistive technology, so the toast is read without it, and it leaves the tab order until focus is in the stack.',
      'Swiping is never the only way to dismiss: the close button, Escape and the timeout do the same. Under reduced motion toasts appear, move and disappear at once.',
    ],
    notes: [
      'Render one `Toast.Root` per toast of `Toast.useManager().toasts`, with the toast as `toast` and its id as `key`. Without children, `Toast.Title` and `Toast.Description` show the toast’s `title` and `description`, and render nothing when there is none.',
      'A toast leaves after `timeout` ms (5000 by default, set on the provider or per toast). The provider shows `limit` toasts at once (3); older ones hide until there is room.',
      'A toast is swiped away towards the edge its stack sits against, or towards the side it is aligned to; `swipeDirection` on `Toast.Root` changes that.',
      '`priority: \'high\'` makes Base UI announce a toast at once, as an alert; it has no look of its own. Base UI also hides a high-priority toast from assistive technology until focus is in the stack, which accessibility checkers report while it is focusable: use it only for what cannot wait.',
      'Not covered: toasts anchored to an element, and styles for Base UI’s `promise()` loading state (it adds a toast with `type: \'loading\'`, which shows as a neutral note).',
      'In a right-to-left app, wrap the viewport in `DirectionProvider`: the sides a toast is swiped towards follow it, not a bare `dir` attribute, and the portal takes the viewport out of any `dir` container (the provider’s direction is carried over to it).',
      'A press on a toast may start a swipe, so its text cannot be selected. Put anything the reader may need to copy, such as an error’s details, somewhere that stays.',
      'For a message that stays in the page, use `Alert`.',
    ],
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
      'Off is an inset pill; on is a raised plate with a visible edge, so the state is not carried by colour. The label keeps its weight.',
    ],
    notes: ['A toggle keeps its width when it turns on: the label does not change weight.', 'For a hardware key with a light, use `Keycap`.'],
  },
  {
    slug: 'toggle-group',
    name: 'ToggleGroup',
    folder: 'ToggleGroup',
    base: { name: 'Toggle Group', slug: 'toggle-group' },
    description: 'Toggles on one inset glass pill bed, sharing one value: one on at a time, or several.',
    hero: { id: 'toggle-group/default', title: 'Default' },
    usage: 'toggle-group/usage',
    examples: [
      { id: 'toggle-group/multiple', title: 'Multiple', description: 'With `multiple`, several toggles can be on.' },
      { id: 'toggle-group/controlled', title: 'Controlled', description: 'Use `value` with `onValueChange`, or `defaultValue`. The value is the list of the values that are on.' },
      { id: 'toggle-group/sizes', title: 'Sizes', description: 'Set the size on each `Toggle`; the bed adds the same padding around every size.' },
      { id: 'toggle-group/vertical', title: 'Vertical', description: '`orientation="vertical"` stacks the toggles in a column, each as wide as the widest one, on a bed whose corners follow the toggles’ pill ends; the up and down arrows move between them.' },
      { id: 'toggle-group/disabled', title: 'Disabled', description: '`disabled` on the group, or on one `Toggle`.' },
    ],
    accessibility: [
      'It is a `group`: name it with `aria-label` or `aria-labelledby`.',
      <>
        <Kbd>Tab</Kbd> enters the group, the arrow keys move between the toggles, <Kbd>Home</Kbd> and <Kbd>End</Kbd> go to the ends, and <Kbd>Space</Kbd> or <Kbd>Enter</Kbd> switches the focused one.
      </>,
      'Each toggle exposes its state as `aria-pressed`. An on toggle has a raised pill and an edge, so the state is not carried by colour. Its label keeps its weight.',
    ],
    notes: [
      'The items are fader-ui `Toggle`s, each with a `value`.',
      'A group is taller than a lone button of the same size: the bed adds its padding.',
      'In a right-to-left page, the arrow keys follow `DirectionProvider`, not a bare `dir` attribute; `DirectionProvider` sets both.',
    ],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    folder: 'Tooltip',
    base: { name: 'Tooltip', slug: 'tooltip' },
    description: 'A short visual hint that floats next to a control on hover or keyboard focus, in caption text on floating glass.',
    hero: { id: 'tooltip/default', title: 'Default' },
    usage: 'tooltip/usage',
    examples: [
      {
        id: 'tooltip/with-arrow',
        title: 'With an arrow',
        description: '`Tooltip.Arrow` adds a glass point aimed at the trigger, and `side` on the positioner chooses where the tooltip opens (`top` by default). Long text wraps at `--fader-tooltip-max-inline-size`.',
      },
      { id: 'tooltip/with-shortcut', title: 'With a shortcut', description: 'A keyboard shortcut drawn with `Kbd`. When your app handles that key, name it on the control too, with `aria-keyshortcuts`.' },
      {
        id: 'tooltip/provider',
        title: 'Provider',
        description: '`Tooltip.Provider` shares the open delay: once one tooltip has shown, its neighbours open at once. Wrap a toolbar, or the whole app, in one.',
      },
    ],
    accessibility: [
      'A tooltip is a visual hint: screen readers and touch screens do not get it. Give the control its own accessible name (an icon button needs an `aria-label`), and keep anything essential out of the tooltip.',
      <>
        It opens on hover and on keyboard focus, and <Kbd>Esc</Kbd> closes it.
      </>,
      'Under reduced motion it appears and disappears at once.',
    ],
    notes: [
      '`Tooltip.Trigger` has no style of its own: render a `Button` or another control through it.',
      'In a right-to-left app, wrap the positioner in `DirectionProvider` so that `inline-start`, `inline-end`, `start` and `end` follow the reading direction.',
      'There are no detached triggers (`createHandle`), popup moving between triggers or cursor-tracking styles.',
      'For a preview of what a link leads to, use `HoverCard`; for content the user acts on, use `Popover`.',
    ],
  },
  {
    slug: 'tube-digits',
    name: 'TubeDigits',
    folder: 'TubeDigits',
    description: 'Numerals that glow inside clear glass tubes, one tube per digit, standing in a dark well inside an ink bezel: for a counter, a score, a frequency or a time that is the centrepiece of a module. It only displays; your app formats the value and changes it.',
    hero: { id: 'tube-digits/default', title: 'Default' },
    usage: 'tube-digits/usage',
    examples: [
      {
        id: 'tube-digits/characters',
        title: 'Characters',
        description: 'Digits, `-` and space (an unlit tube) take a tube each. `.` lights the decimal dot of the tube before it, and `:` puts two dots between groups. Keep the length fixed (`"0042"`, not `"42"`) so the display keeps its size. `valueText` says what the number means.',
      },
      {
        id: 'tube-digits/sizes',
        title: 'Sizes',
        description: 'Set `font-size` on the display: the tubes, the well and the bezel scale together. The default is 2.5rem. From a font size of 45 CSS px, a fine mesh shows behind each numeral.',
        stack: true,
      },
      {
        id: 'tube-digits/changing',
        title: 'Changing value',
        description: 'Only the tubes whose numeral changes cross-fade: the old numeral fades out a little slower than the new one fades in, so the tube is never dark between two digits. A change during a fade goes straight to the latest numeral. `fade={false}` changes numerals at once. This score is announced politely once it has been steady for a second.',
      },
      { id: 'tube-digits/on-module', title: 'On a module', description: 'Under the card’s title, which names it through `aria-labelledby`, with a status at the top right and the unit below. The bezel makes it an object on glass and on every module tone.' },
    ],
    accessibility: [
      'It is not focusable and takes no input. The root is a `group` (or pass `role="timer"` for elapsed or remaining time), named by `label` or `aria-labelledby`; the types require one of them.',
      'The tubes are hidden from assistive technology. The value as drawn (or `valueText`) is in the page once, as text that is always current.',
      'By default nothing is announced, so a clock never speaks on its own. `announce="polite"` is for counters whose changes matter: a change is announced once it has been steady for a second, and a value that keeps changing at most once every five seconds, with its latest value.',
      'The numerals are drawn, so users cannot resize or restyle them (an image of text): keep to short numeric readouts, and show a long or essential reading as real text too.',
      'Under reduced motion, and with `fade={false}`, numerals change at once. On a large display updated fast, changes are held to about three a second, so the glow never flashes (WCAG 2.3.1); the text stays current.',
      'A display that updates by itself for more than five seconds, such as a clock with seconds or a running counter, is moving content (WCAG 2.2.2): give users a way to pause or hide it.',
    ],
    notes: [
      'It never reads the clock or runs a timer, and never pads, rounds or localises: leading zeros, the decimal separator and the unit are yours. Put a unit beside the display, not in the value.',
      'A `.` with no tube before it (write `"0.5"`, not `".5"`), a second `.` on the same tube, and any other character show as an unlit tube, are read as a space, and log a warning in development.',
      'The numerals run left to right in a right-to-left page too; the display itself takes its place from the container. There is one glow colour and no size prop, and the glow never flickers.',
    ],
  },
];
