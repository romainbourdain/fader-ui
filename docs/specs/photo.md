# Photo spec

> Status: draft · Source: written from the operator's brief of 2026-12-21 (in French: images in a skeuomorphic style, a photo with a white border and a piece of tape, and photos with a television filter, horizontal lines over the picture), with no reference observed. Everything beyond that brief and [visual-language.md](visual-language.md) is a fader-ui choice and is marked **Decision**. Amended 2026-12-28 from [visual-refresh.md](visual-refresh.md); the amended statement is marked *visual-refresh*. · Gap: `photo`

Register: **instrument** (operator decision, 2026-12-21). It follows [visual-language.md](visual-language.md): *Paper*, *Tape*, *Scanlines*, *Light* and *Ornament and iconography* (the bitmap rule: the image is the app's, every material around it is drawn).

## Purpose

Shows an image the app supplies as a physical object, to give a page, a profile or a showcase some warmth: a team photo, a product shot, a memory in a timeline, a "now playing" picture. It comes in two looks, one component with a `variant`:

- **Print** (default): a photographic print with a white paper border, held to the surface by a strip of tape.
- **Screen**: the picture shown as on an old television: fine horizontal scanlines drawn over it, optionally framed by a bezel.

Use it when the image is a showpiece. For an ordinary content image (an article illustration, a gallery thumbnail), use a plain `<img>`; for a person's small round picture, use `Avatar`. The screen's scanlines lower an image's detail, so it is not for images whose fine content matters (a chart, a screenshot of text).

## Anatomy

### Print, from back to front

1. **Shadow**: a soft drop shadow under the paper, slightly uneven: a little deeper under the bottom corners, as if they lift off the surface.
2. **Paper**: the print's body in the *Paper* material: matte off-white, flat, no gloss and no wall. It shows as an even border on the top and sides, and a deeper margin at the bottom.
3. **Image**: the app's image, filling a window cut in the paper, with a hairline darker edge where it meets the paper.
4. **Caption** (optional): text in the bottom margin, centred.
5. **Tape**: one or two strips in the *Tape* material across the top edge (see *Data model*).

### Screen, from back to front

**Decision (operator, 2026-12-21):** by default the screen is the image with scanlines only, like a filter on the picture; `bezel` adds an ink frame around it.

1. **Bezel** (only with `bezel`): a thick, rounded ink frame with a lighter rim and a short drop shadow, ink in both themes, like the bezel of every display. It turns the picture into an object, a small set, and separates it from whatever it sits on.
2. **Image**: the app's image, with corners slightly rounded: a small radius of its own (about a twentieth of its shorter side), or concentric with the bezel when there is one, which it then fills edge to edge. **Decision:** there is no dark display glass in front of it or around it, and no reflection band: the picture itself is the screen.
3. **Scanlines**: the *Scanlines* material: fine, evenly spaced, horizontal dark lines drawn over the whole picture (see *Visual description*).
4. **Caption** (optional): below the picture (below the bezel when there is one), caption size, in the surrounding text colour, which it inherits (as the label of `LevelMeter`).

Everything except the image and the caption is decorative (`aria-hidden`, or drawn without an element of its own). The image and the caption carry the meaning (see *Accessibility*).

## Data model

- **Image:** `src` and `alt` are required, plus the usual image attributes the consumer may pass through to the `<img>` (`srcSet`, `sizes`, `loading`, `decoding`, `width`, `height`, `crossOrigin`). **Decision:** the component renders one native `<img>` and does not load, decode or cache the image itself; it never fetches.
- **Alt text:** a string; `alt=""` marks the image as decorative (see *Accessibility*). **Decision:** the types require `alt`, so leaving it out is a type error rather than an unnamed image.
- **Caption:** optional `caption` (text or inline content).
- **Variant:** `variant`, `'print' | 'screen'`, default `'print'`, rendered as `data-variant`.
- **Bezel** (screen only, **Decision (operator, 2026-12-21)**): `bezel`, a boolean, default `false`. When true, the ink bezel frames the picture; rendered as `data-bezel` (present when true). It is ignored on a print.
- **Ratio** (**Decision**): the window has a fixed aspect ratio, `ratio`, a number (width over height). Default: 1 (square) for a print, 4 : 3 for a screen. The image covers the window, centred, and is cropped to it, so a set of photos lines up whatever their source sizes. A consumer who must not crop passes the image's own ratio.
- **Width** (**Decision**): no size prop. The photo takes the inline size the consumer gives it (its container, or a width class) and everything else follows from that width and `ratio`: border, margins, tape and bezel are ratios of the width (see *Visual description*). It never upscales or reflows its content.
- **Tape** (print only, **Decision**): `tape`, `'top' | 'corners' | 'none'`, default `'top'`. *Top* is one strip across the middle of the top edge; *corners* is two strips, each across one top corner at about 45°. Rendered as `data-tape`.
- **Tilt** (print only, **Decision**): `tilt`, `'none' | 'left' | 'right'`, default `'none'`. *Left* and *right* turn the whole print, caption included, by a small angle (about 2°), so a row of prints looks pinned by hand. Rendered as `data-tilt`. It does not mirror in a right-to-left container: it is the print's pose, not a direction of reading.
- **Box** (**Decision**): the tape that rises above the paper, the corners of a tilted print and the shadow all stay inside the component's own box. The box reserves the same room on every side for every `tape` and `tilt` value, so prints with different tape and tilt line up in a row or a grid, and nothing is clipped by a container that hides overflow or overlaps a neighbour. The paper is that much narrower than the box; the border ratios above are taken from the paper's width.
- **Status** (**Decision**): `data-status` is `loading`, `loaded` or `error`, from the `<img>`'s own load and error events. On mount, and whenever `src` changes, the component also reads whether the image has already completed (a cached or server-rendered image can finish before the events are listened to): complete with a decoded size is `loaded`, complete without one is `error`. The loading look also sits behind the image, never over it, so a missed event can never hide a picture the browser has painted. The component shows each status (see *States and variants*); it never retries.
- **Base UI part:** custom; Base UI has no part for a framed image. **Decision:** `Avatar` is not used: its image part only shows once loaded and falls back to initials, which fits neither a print nor a screen. The root is a `<figure>` with a `<figcaption>` when a caption is given, and a plain element otherwise (a figure without a caption adds a grouping and no name).

Proposed API (the Implementer refines it within [components.md](../standards/components.md)): `src`, `alt`, `caption`, `variant`, `ratio`, `tape`, `tilt`, `bezel`, plus the image attributes above, which go to the `<img>`. **Decision:** everything else goes to the root (the `<figure>` or plain element): `ref`, `id`, `style`, `className` (appended after ours), `data-*`, `aria-*` and other HTML attributes, as for any component (components standard, *Shape* 3).

## States and variants

- **Loaded:** the picture in its window.
- **Loading** (**Decision**): a print shows its window as blank paper a shade darker than the border, like an unexposed print; a screen fills the picture's place (inside the bezel, or the bare rounded rectangle without one) with a flat, matte dark tone from the ink family with the scanlines over it, a set that is on with no picture yet. Without a bezel, that dark rectangle alone marks where the picture will be. Neither shows a spinner.
- **Error** (**Decision**): the window keeps its loading look and shows the alt text inside it, centred, in caption size (in the cream material's text role on a print, the ink material's text role on a screen), so a sighted user knows what was meant to be there; with `alt=""` it stays empty. The browser's broken-image icon is never shown. **Decision (name):** hiding a broken `<img>` also removes its name, so on error the failed `<img>` is hidden from everyone and the visible copy takes over: it is exposed as an image (`role="img"`) named by the alt. Exactly one element carries the name in every status. With `alt=""`, nothing is exposed, as before the error.
- **Print** and **screen** are the two variants; `tape` and `tilt` apply to the print only and are ignored on a screen; `bezel` applies to the screen only. The loading and error looks are the same with and without a bezel; only the frame around them changes.
- Not interactive: no hover, pressed, focus or disabled state. A consumer who wants a clickable photo wraps it in a link or a `Button`, which brings the name, the focus ring and the keyboard; the photo stays presentational inside it.

## Interaction and keyboard

None. The photo is not focusable and has no pointer behaviour of its own. Accessibility pattern: none from the APG; it is a native image, with a native figure and caption when captioned (HTML semantics, [accessibility.md](../standards/accessibility.md) *Behaviour* 2).

## Motion

- **Print:** none. The tape, tilt and shadow are still; nothing sways or lifts.
- **Screen switch-on** (**Decision**): when the image has loaded (first load, or a new `src`), the picture opens from a thin bright horizontal line at mid-height to its full height, about 250 ms with an ease-out, once. It is a single change, never repeated by the component, so it is not a flash under WCAG 2.3.1 (which counts at least three in one second). A consumer that changes `src` several times a second would repeat it; **Decision (rate limit):** a switch-on starts only if at least a third of a second has passed since the **start** of the previous one, whether or not that one is still running. An image that loads sooner replaces the picture at once, with no switch-on. So the effect starts at most three times in any one second, within the WCAG 2.3.1 general flash threshold (no more than three flashes in any one-second period) whatever the photo's size.
- **Decision:** the scanlines are static. No flicker, no rolling band, no noise, no jitter and no colour fringing: each is either a flash risk (WCAG 2.3.1) or a looping animation that would need a pause control (WCAG 2.2.2), for decoration only.
- **Reduced motion:** the picture appears at once, with no switch-on.

## Visual description

### Print

- **Border:** on the top and sides about a sixteenth of the print's width; the bottom margin about three times that. **Decision:** the bottom margin is always deeper, with or without a caption, because that proportion is what makes the object read as a print; with a caption that does not fit on one line, it grows to hold the extra lines.
- **Paper:** the *Paper* material, off-white with no gradient and no grain (*visual-refresh*: the grain of the visual language is for module panels and keycaps only, so the paper stays flat and the single measurement under *Accessibility* stands). **Decision:** it does not invert with the theme (materials are objects), and it is toned down slightly in the dark theme so a bright print does not glare on a dark canvas. A faint darker outline at its edge keeps it apart from pale surfaces (cream modules, milky glass, the light canvas), together with the shadow.
- **Image edge:** a hairline a shade darker than the paper around the window, as where the picture's emulsion stops. The image itself is shown as given, with no colour filter, no fading and no grain.
- **Tape:** the *Tape* material: translucent, matte, slightly warm, so the paper and the picture show through it. A *top* strip is about a third of the print's width long and about a quarter as tall as it is long, turned a few degrees off the horizontal, and centred on the top edge so that about half of it lies above the paper on the surface. Its two ends are jagged, as if torn by hand; the jag is drawn by us. *Corner* strips are shorter, about a quarter of the width, each across one top corner. **Decision:** tape overlaps the picture by at most about a tenth of the window's height, so it never hides much of the image. Where tape lies on the surface beyond the paper, it casts no shadow of its own; it is too thin.
- **Shadow:** soft, straight down (*Light*), a little longer under the bottom corners. In the dark theme it is deeper and shorter.

### Screen

- **Bezel** (with `bezel`): about a twelfth of the screen's width, thick and rounded, with its lighter rim on the top edge and a thin dark inner edge where it meets the picture, its radius concentric with the picture.
- **Picture:** flat, not bulged or distorted. **Decision:** no curvature, because bending the image would distort the app's content.
- **Scanlines** (**Decision**): thin dark horizontal lines across the full width of the picture, spaced at a fixed fraction of the component's own font size (inherited from where it sits, so about a sixth of body text by default), rounded to whole device pixels so every line and gap renders the same, so they stay fine and even at every photo width and never thicken into stripes on a large screen or blur into grey on a small one. Each line darkens what is under it by a limited amount, about a third, never to black, so the picture stays recognisable. The lines are slightly softened, not hard-edged.

### Where it sits

- **On a `Card` module:** a print looks taped to the panel, its shadow on the panel's face and its tape partly on the material; a screen with a bezel sits on the panel like any display; without one, the scanlined picture lies flat on the panel like a printed image. On a teal, coral, orange or lilac module the off-white paper and the dark bezel both stand out; on a cream module the paper's outline and shadow keep the print apart (see *Paper*), and on an ink module the bezel's lighter rim keeps the screen apart.
- **On glass:** both are opaque objects; neither is blurred or frosted, and neither shows the backdrop through it. The print's tape is translucent, so on glass it shows the glass tint through it. The print's outline and shadow separate it from milky glass and the light canvas; the screen's lighter bezel rim separates it from smoked glass and the dark canvas. Without a bezel, the picture's own edge is all that separates it (see *Accessibility*).
- **Caption colours:** on a print, the caption is printed on the paper in the cream material's text role (dark ink, since the off-white paper is close to cream), in both themes, because the paper does not change with the theme. On a screen it sits outside the picture (and the bezel) and inherits the surface's text role (see the [card spec](card.md), *Text roles for contents*).

## Accessibility

- **Name and role:** the `<img>` is the image, named by `alt`. The alt describes the picture's content, not its frame: never "photo of", "taped print" or "TV screen". **Decision:** with `alt=""` the image is decorative and hidden; a caption, if given, is still read as text.
- **Figure:** with a caption, the root is a `<figure>` and the `<figcaption>` gives it its name. The alt and the caption should not repeat each other: the alt says what is in the picture, the caption adds context (who, when, where). The stories show that use.
- **Decorative parts:** paper, tape, shadow, bezel and scanlines are hidden from assistive technology.
- **Contrast:**
  - the caption on paper: the pair *paper face × cream text role*, at 4.5:1 in each theme (the paper is toned down in the dark theme, so it is a separate pair per theme). The paper is flat, so there is one point to measure. The PR that implements Photo adds this pair to the contrast checks (`scripts/contrast.test.ts`), with the two error-text pairs below;
  - the caption on a screen: inherits the surface's text roles, already checked at 4.5:1;
  - the alt text shown on error: 4.5:1 for *blank paper × cream text role* (print) and *screen loading tone × ink text role* (screen), and the scanlines must not lower it, so the error text sits above them;
  - the frame itself (paper edge, bezel) is not a control and carries no information, so it needs no ratio;
  - **without a bezel**, nothing guarantees that the scanlined picture's edge stands out from the surface: a dark picture on a dark surface, or a pale one on a pale surface, can blend at its edges, as any plain `<img>` does. That is acceptable because the edge carries no information (WCAG 1.4.11 does not apply to it). What helps, without promising a ratio: the scanlines stop at the picture's edge, which gives a faint striped boundary on any surface, and the rounded corners. A consumer who needs the screen to stand out on every surface sets `bezel`, whose lighter rim and dark body separate it on both pale and dark surfaces. The loading tone is dark, so an empty screen without a bezel reads on pale surfaces but can blend with ink and smoked glass; its error text still reaches 4.5:1 because it is measured against the loading tone, not the surface;
  - the picture's own content is the app's: the component does not raise or lower its contrast, except for the screen's scanlines, which do. **Risk:** text, charts or fine detail inside a picture lose contrast under scanlines. The purpose section steers such images to the print look or to a plain `<img>`.
- **Prefers more contrast** (**Decision**): under `prefers-contrast: more`, the screen drops its scanlines, and the picture shows plain (inside the bezel, when there is one).
- **Forced colours:** paper, tape, shadows and scanlines disappear; the image is shown as is (browsers leave images alone). The window gets a thin system-colour border (`CanvasText`) and the caption uses the system text colour.
- **Motion and flashing:** as *Motion*: no repeated effect, the switch-on at most once per third of a second, none under reduced motion.
- **Text in the tape or on the paper:** none is drawn (no stamp, date or handwriting); the caption is the only text.

## Out of scope

- A handwritten caption: the library ships system fonts only (clean-room *Assets*), and a bundled handwriting font would need an RFC.
- Other print looks: instant-film chemistry marks and brand-like frames, torn or burnt edges, push pins, paper clips, stacks of prints, curled corners.
- Other screen looks and effects: dark display glass or a reflection over the picture, a vignette, curved glass, flicker, rolling bands, noise or static, colour fringing, a tuning knob, power and channel buttons.
- Colour filters on the image (sepia, fading, grain), and any processing of the image's pixels.
- Lightbox, zoom, pan, image loading and placeholders (blur-up), retry on error.
- Bitmap textures for the paper or tape: they are drawn, like every other material.
