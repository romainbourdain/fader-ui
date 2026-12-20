# Dot matrix spec

> Status: draft · Source: operator's reference screenshot (2026-12-20) and the public reference website listed in [clean-room.md](../standards/clean-room.md), viewed 2026-12-20 (its interactive machine: a square pixel screen showing an animated face), described in our own words. Statements marked **Decision** are fader-ui choices the reference does not show. · Gap: `dot-matrix`

Register: **instrument** (operator decision, 2026-12-20). It follows [visual-language.md](visual-language.md): *Dark glass*, *Light*, *Display pixels* (under *Light colours*), *Typography* (dot-matrix glyphs) and *Motion*.

## Purpose

A small pixel screen behind dark glass that shows a short text, a symbol or a piece of pixel art, still or animated: a status word, a counter, a mascot's face, a tiny chart. It gives a panel personality and a readout. It is not for body text or essential long content (that stays real text), not for a time on flaps (`FlipClock`), and not for a measured level (`LevelMeter`).

## Anatomy

From back to front:

1. **Bezel**: a thick, rounded ink frame with a lighter rim and a short drop shadow. **Decision:** ink in both themes, like every display.
2. **Screws** (optional, decorative): small domed heads in the two lower corners of the bezel (*Ornament*: at most two).
3. **Glass**: the dark glass screen with its soft reflection band across the upper part.
4. **Pixel grid**: every cell of the grid, visible when unlit as a dim cell of the glass.
5. **Lit pixels**: a bright core and a short halo that bleeds a little into the gaps around it.
6. **Text alternative**: not visible (see *Accessibility*).

Everything visible is decorative (`aria-hidden`); meaning comes from the text alternative.

**On glass or on a module:** the bezel makes the screen a self-contained object that reads on a translucent glass surface. On a `Card` module it sits in a sunken-deep well, and the module may span rows around it (a large screen is a module of its own, as in the reference).

## Data model

- **Grid:** `columns` × `rows`, fixed by the consumer. **Decision:** default 32 × 9, one line of text with a blank row above and below. The screen's size is the grid times the pixel pitch; it does not stretch.
- **Pixel shape:** **Decision:** square cells with slightly rounded corners by default (as in the reference); round dots as an option.
- **Pixel size:** **Decision:** a few sizes (small, medium, large), each a pixel pitch; medium makes a glyph about as tall as body text's cap height or more.
- **Content**, one of:
  - **Text**, rendered with fader-ui's own pixel font. **Decision:** a monospaced font on a 5 × 7 cell with one blank column between glyphs and one blank row between lines (so numerals are tabular). It covers printable ASCII, the common accented letters of Western European languages, and a few symbols (arrows, check, cross, heart, note, bullet, degree). Lowercase descenders fit in the 7 rows. The glyphs MUST be designed for fader-ui on this grid, not traced from an existing pixel font or character ROM. A character the font lacks shows a hollow box. Text aligns to the start (default), centre or end, is centred vertically, and new lines stack while rows allow.
  - **Bitmap**: one frame of pixel art. **Decision:** given as rows of characters, one per pixel: `.` or a space is unlit, `y`, `o` and `l` light the pixel in pale yellow, orange or lilac (*Display pixels*). A bitmap smaller than the grid is centred; a larger one is clipped.
  - **Frames**: a list of bitmaps played in order, with a frame duration (**Decision:** about 150 ms by default) and an optional duration per frame (to hold a blink, for example).
- **Colour:** text lights in one display colour, pale yellow by default (orange or lilac on request); a bitmap picks per pixel. No other colours and no brightness levels.
- **Scrolling text:** opt-in. When the text is wider than the grid, it enters from the inline end and moves one column per step towards the inline start (mirrored in a right-to-left container), at about 15 columns per second.
- **Playback:** **Decision:** scrolling and frames play once and stop on the **rest frame**: the last frame of a sequence, or the text at its start position for scrolling text. Looping is opt-in. A `playing` control pauses and resumes, and a frame index can be set directly (for stories and visual tests). The current state is exposed as `data-playing`.

## States and variants

- **Blank:** no content, the grid of unlit cells visible: a screen that is on but empty.
- **Still:** text or bitmap.
- **Playing / paused / ended:** as *Playback*. Paused and ended look like a still frame.
- **Overflowing text without scrolling:** clipped at the inline end, with the last visible glyph replaced by an ellipsis of three single pixels (**Decision**), so the cut is visible.
- No hover, pressed, focus or disabled states: the screen is not interactive.

## Interaction and keyboard

None. The screen is not focusable and ignores the pointer. **Decision:** a consumer who wants a clickable screen (the reference changes the face when the screen is pressed) wraps it in a `Button`, which gives the name, focus and keyboard; the screen stays presentational inside it. Accessibility pattern: none (presentational with a text alternative, `accessibility.md` Behaviour 2).

## Motion

- Every change steps frame by frame, never tweened (*Motion*, dot-matrix change). Pixels switch with no fade.
- **Flashing guard (WCAG 2.3.1):** **Decision:** when two consecutive frames differ in more than half of the grid's pixels, the earlier one is held for at least a third of a second, so the screen never flashes more than three times per second whatever frames it is given. Scrolling text moves a few pixels at a time and is not affected.
- **Reduced motion:** the screen shows the rest frame directly and stays still: no scrolling, no frame playback. Overflowing text is clipped as above.

## Visual description

- **Grid:** the gap between pixels is about a fifth of the pixel size. Unlit cells are faint but visible, so the grid reads as a screen even when blank. A lit pixel's halo spreads into the gaps around it, so neighbouring lit pixels merge a little into a solid shape while the grid stays readable.
- **Glass and bezel:** the glass keeps an even margin of one to two pixel pitches around the grid. The bezel is thick, about a sixteenth of the screen's shorter side and never less than two pitches, with radii concentric with the glass.
- **Colours together:** pixel art may mix the three display colours in one frame. **Decision:** text uses one colour per screen.
- **Themes:** the glass and bezel stay dark in both themes; in the light theme the bezel shadow is softer and shorter, in the dark theme the pixels read stronger (*Light*, dark theme).

## Accessibility

- **Text content:** **Decision:** the full string is present as real, visually hidden text (even when scrolling or clipped), and the pixels are hidden, so screen readers read it in place. It changes when the text changes, not on each scroll step.
- **Bitmap or frames:** `role="img"` with an accessible name that the consumer must supply; it describes the picture or the whole animation ("Smiling face, blinking"), not each frame. A consumer may instead mark it decorative, hiding it completely.
- **Live updates:** no live region by default; a consumer whose text is a status message may make it polite.
- **Images of text (WCAG 1.4.5):** pixel text cannot be resized or restyled by the user, so it suits short strings only (a word, a number); essential or long content also appears as real text. The stories show that use.
- **Contrast:** lit text pixels reach 4.5:1 against unlit cells and the glass; lit art pixels reach 3:1. All three display colours meet this on the glass, in both themes, and the reflection band never lowers it.
- **Colour:** a bitmap's meaning never rests on its colours alone (forced colours removes them, below).
- **Pause (WCAG 2.2.2):** a looping animation or scroll that runs more than five seconds needs a visible pause control; the app provides it with `playing` (the reference has one next to its machine). The default play-once behaviour keeps short content within the rule.
- **Forced colours:** glass, glows and the reflection disappear. The screen gets a system-colour border, lit pixels use the system text colour on the system background, and unlit cells are not drawn, so text stays legible.

## Out of scope

- Brightness levels, greyscale, and colours other than the three display colours.
- Drawing or editing pixels by the user, and pointer interaction on the screen.
- Loading fonts or images (GIF, PNG): content comes as text or character rows.
- Scripts the built-in font does not cover (non-Latin, right-to-left glyph shaping); right-to-left containers mirror alignment and scrolling only.
- Smooth (sub-pixel) scrolling and vertical scrolling.
- Charts with axes and data mapping; a consumer can draw a tiny chart as a bitmap.
