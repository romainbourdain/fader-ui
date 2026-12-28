# Embossed label spec

> Status: draft · Source: the operator's brief of 2026-12-21 (a strip of plastic label tape with raised letters, stuck on a module panel, for short names). No reference product was observed; this spec applies [visual-language.md](visual-language.md) and our existing specs, so almost everything here is a fader-ui choice, and the main ones are marked **Decision**. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md); the amended statement is marked *visual-refresh*. · Gap: `embossed-label`

Register: **instrument** (operator decision, 2026-12-21; visual-language *Two registers*). Light, depth, typography and ornament come from that spec; this one adds the label tape and its raised letters.

## Purpose

A short name on a strip of plastic label tape, as if someone had punched it out letter by letter and stuck it on the device: the name of a module, a channel or a rack, or a short tag beside a control ("Vocals", "Bus A", "Spare"). It adds a hand-labelled touch to a panel. It is static text, never a control.

Use it for a few words at most. Use the module's printed title (`Card.Title`) for an ordinary panel title, `Badge` for a status or a count in the glass register, and `Kbd` to show a key.

## Anatomy

From back to front:

1. **Tape**: a flat strip of plastic, cut square at both ends with slightly rounded corners. It is thin and has no wall.
2. **Sheen**: a soft, lighter band along the upper part of the tape, as the light from above catches its surface. Decorative.
3. **Letters**: the text, raised out of the tape. Each stroke is pale where the plastic was stretched, with a faint brighter edge along its top and a fine dark line along its bottom, where it throws a tiny shadow onto the tape.

The tape and the sheen are drawn by the component and hidden from assistive technology. The letters are the real text of the element (see *Accessibility*).

**Decision:** the component is a single function, `EmbossedLabel`, with no parts. Its text is its `children`.

## States and variants

- **Tone** (`tone`, **Decision (operator, 2026-12-21, rules PR #53; embossed-label tapes 2026-12-24)**): `ink` (default), `teal`, `coral`, `orange` or `lilac`, typed `'ink' | 'teal' | 'coral' | 'orange' | 'lilac'` and rendered as `data-tone`.
  - *Ink*: near-black tape with a faint warm tint.
  - *Teal*: a deep teal, darker than the teal family's face, close to its wall.
  - *Coral*: a deep coral, darker than the coral family's face, close to its wall. It stays clearly apart in hue from the orange tape and from danger red (visual-language *Light colours*), since a darker coral moves towards both.
  - *Orange*: a deep burnt orange, darker than the orange family's face, close to its wall.
  - *Lilac*: a deep violet, darker than the lilac family's face, close to its wall.

  **Decision:** the tape colours are tape roles of their own, one tape face per tone, not the material wall roles. They are chosen so that the letters reach 4.5:1 on them, and may be darker than the walls to get there; sharing the wall tokens would tie the label's contrast to every later change of a wall.

  The letters are the same pale off-white on every tone. **Decision:** every tape tone is deep, because the letters are pale (stretched plastic turns pale) and must reach 4.5:1 against the tape. A cream, clear or bright accent tape (a teal, coral, orange or lilac face) cannot carry pale letters at 4.5:1, so there is none.
- **Decision:** the tone does not change with the theme, and the default is ink in both themes. Label tape is an object, like every material (visual-language *Colour roles*). This departs from the rule that neutral instruments are cream by default (in both themes since *visual-refresh*; in the light theme only before): a cream tape would need dark letters, which embossing does not produce. An ink module is a common choice (*visual-refresh*: it is no longer the dark theme's default), so an ink tape can sit on an ink panel. **Decision:** the tape therefore always carries an **edge line** (see *Depth*), so it never blends into its surface, whatever the pairing.
- **Text case** (**Decision**): the text is shown as given, never transformed to capitals. Sentence case applies (visual-language *Typography*); short tags of two or three letters may be written in capitals by the consumer.
- **Size** (**Decision**): no size prop. The label takes the font size of the text around it, as `Led` does, and the tape's height and ends follow from it. (`Kbd` is different: it is fixed at caption size and never wraps.) A consumer who wants a bigger label sets a larger font size on it.
- No hover, pressed, focus, selected or disabled state: the label is not interactive. Inside a disabled control or a faded module it fades with its host.

## Interaction and keyboard

None. The label is not focusable and takes no pointer or keyboard input. Its text can be selected and copied like any text. There is no Base UI part for it; it is a presentational component with real text as its content (accessibility standard, *Behaviour* 2).

## Motion

None. The label never moves, peels or animates; there is nothing to change under reduced motion.

## Visual description

- **Placement**: inline, on the line of text it sits in, its letters on the same baseline as the text around it. On a module panel it typically sits in the header or the footer, or under a control.
- **Room on the line** (**Decision**): the tape is taller than the letters, so the label makes room for itself instead of spilling over its neighbours. Its own line height is the tape's height plus a gap of about a quarter of that height. The line that holds the label grows to fit it, so the tape and its contact shadow never overlap the line above or below, and two wrapped pieces of tape (see *Lines*) sit apart by that gap. The tape's height comes from the font size, never from the line height, so a user who increases line spacing (WCAG 1.4.12) only widens the gap.
- **Proportions**: the tape is about twice the letters' capital height tall. Each end extends about one letter width beyond the text, as a cutter leaves a margin. Corners are slightly rounded, with a radius of about a tenth of the tape's height (**Decision:** a new *tape* radius role, smaller than the kbd radius, so the strip reads as cut tape and not as a key or a pill).
- **Depth**: the tape lies flat (the *Flush* level: it is static, not something to press). Only its thinness shows: an **edge line** all round the tape, a very short, tight contact shadow under it, and a hairline darker edge along the bottom. **Decision:** the edge line is the shared pale edge of wells (the same role as the fader groove's edge line and the LED socket's), brightest along the top where the light catches the cut edge. It follows the two-tone rule of those parts: on pale surfaces (cream, teal, coral, orange, lilac, milky glass, the light canvas) the deep tape itself stands out; on dark ones (ink, smoked glass, the dark canvas) the edge line does. **Decision:** no wall and no raised shadow. The raised letters are the second exception to visual-language principle 2 (depth means something): they are relief on a strip stuck flat on the panel, not controls, and do nothing. The relief is therefore kept fine, a highlight and a hairline shadow on each stroke, never the wall and drop shadow of a raised control.
- **Material**: satin plastic, between matte and glossy. The sheen is a soft band in the upper part, never a sharp specular highlight (visual-language principle 6).
- **Letters**: the *legend* weight (bold) at the surrounding size, with slightly open tracking, as a label maker spaces its letters evenly. **Decision:** the system sans of the library, not a monospace font: system monospace stacks vary too much between platforms, and the library ships no font. The raised relief is drawn with the light from above: the top edge of each stroke catches a faint highlight and its bottom edge drops a fine shadow onto the tape. The relief is never the only thing that separates letters from tape (see *Accessibility*).
- **Lines** (**Decision**): the label is meant to fit on one line. If its container is narrower than the text, the text wraps and each line becomes its own piece of tape with its own cut ends and edge line, as if a second strip were stuck below the first (spaced as in *Room on the line*). **Decision:** the tape is always drawn on an inline element, which is what lets it break into one piece per line. When the label is rendered as a heading or a `label` (see *Accessibility*), that element is the outer box and the tape is drawn on an inline span inside it, so the per-line look is the same. The text is never cut off or shortened with an ellipsis.
- **On a module panel, on glass, on the canvas**: the label looks the same everywhere. It does not know what it sits on and has no prop for it. On glass the tape is opaque, so the blurred backdrop never shows through behind the letters.
- **Right-to-left**: the text runs right to left; the light, the sheen and the relief do not mirror.
- **Themes**: the tape and the letters are objects and do not change; the contact shadow is a little deeper in the dark theme.
- **Tokens** (for the Implementer): the roles this spec names are the tape face for each tone (new roles, not the material walls), the sheen, the tape's bottom edge, the letter colour, the letter highlight and shadow, the tape radius and the gap on the line. The edge line reuses the existing well edge role. Values are fader-ui's own picks, checked for contrast.

## Accessibility

- **Element and name** (**Decision**): the root is a `span` with no role, so the label can sit inside a heading, a `Card.Title`, a footer, a table cell or a form label, and its text joins their name. A `render` prop (Base UI `useRender`, as in Card) chooses another element, such as a heading or a `label` tied to a control; the tape stays on an inline span inside it (see *Lines*). The label adds no `aria-label`: its accessible text is its own content, which reads, translates and can be found with in-page search.
- **Decorative parts**: the tape, the sheen and the relief lines are hidden from assistive technology (drawn so they are not part of the text).
- **Text contrast (embossed text)**: the letter fill reaches 4.5:1 against the tape in every tone, measured at the tape's lightest point (the sheen band) and recorded there. The relief lines do not count towards it. **Risk:** the pale letters fall short of 4.5:1 on the coral family's wall, so the coral tape will need to be darker than that wall, as *Tone* allows, while staying apart from the orange tape and danger red. A label that separates its letters from the tape only by relief (same-colour embossing) would be near 1:1, which is why the letters are pale. The bottom shadow line of each stroke is darker than the tape and must not touch the next letter, so it cannot blur the letter shapes at small sizes.
- **Small sizes**: at caption size the letters stay bold and keep 4.5:1; the relief lines are thinner than a stroke so the letter shapes stay clear.
- **Tape against its surface**: the tape is not a control and carries no state, so WCAG does not ask for 3:1 on its outline (like a card's rim); only the letters must read. **Decision:** it gets there anyway through the two-tone edge (see *Depth*), so the label reads as a tag on every surface, including the default ink tape on the dark theme's default ink module.
- **Colour is never a signal**: the tone is decoration. A label never shows a status by its colour; use `Badge`, `Led` with text, or words in the label.
- **Text spacing** (WCAG 1.4.12): when a user increases letter, word or line spacing, the tape grows with the text and nothing is clipped.
- **Forced colours**: the tape, the sheen and the relief disappear. The letters take the system text colour, and **Decision:** the label keeps a thin system-colour border around each piece of tape, so it still reads as a tag and not as loose text.
- **Selection**: selected text uses the system's selection colours, which stay readable on the tape.

## Out of scope

- Icons or symbols other than characters typed in the text.
- Other tape colours (cream, clear, bright tones, metallic), patterned or printed tape, and a consumer colour (theming is gap F2).
- A crooked or tilted label, peeling corners and wear.
- Editing the label in place, or a label that is a button or a link.
- A "printing" animation that punches the letters one by one.
- A bundled typeface that imitates a label maker's letters.
