/**
 * Contrast pairs required by docs/specs/visual-language.md (as amended by visual-refresh.md), computed
 * from src/tokens/tokens.ts.
 *
 *   bun scripts/contrast.ts   print every pair with its ratio and minimum, the grain's distance from
 *                             every face with its ceiling, then the hue distances of the status colours
 *                             from the orange face (a record, with no minimum)
 *
 * scripts/contrast.test.ts fails when one drops below its minimum. axe cannot measure gradient
 * faces or translucent glass, so these numbers are the record the spec asks PRs to give.
 *
 * - Gradient faces are measured at both ends (face and face-top); the lower ratio is kept.
 * - Translucent glass is laid over every grey backdrop from pure black to pure white, and the
 *   lowest ratio is kept. Any backdrop colour composites to a luminance inside that range, and a
 *   stack of glass layers is bounded by its top layer alone, so this covers every stack too.
 * - Two-tone parts (the focus ring and its edge, a well's dark interior and its pale edge line)
 *   pass on a surface when either tone reaches the minimum against it.
 * - An ornament has a ceiling instead of a minimum (`max`): its highest ratio is kept, and it must
 *   stay at or under the ceiling.
 * - The two grained faces (a module panel, a keycap) are measured at the grain's extremes: at each end
 *   of the gradient, the plain face, the face under the darkest speck and the face under the lightest
 *   speck, and the lowest ratio is kept. The grain itself has a ceiling, not a minimum: `grainBounds`.
 */
import { base, dark, grain, light } from '../src/tokens/tokens.ts';

export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

export function parseColor(value: string): Rgba {
  const hex = /^#([0-9a-f]{6})$/i.exec(value);
  if (hex?.[1]) {
    const n = Number.parseInt(hex[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 };
  }
  const rgb = /^rgb\((\d+) (\d+) (\d+) \/ (\d+(?:\.\d+)?)%\)$/.exec(value);
  if (rgb) return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]), a: Number(rgb[4]) / 100 };
  throw new Error(`Cannot measure colour "${value}": use #rrggbb or rgb(r g b / a%).`);
}

/** `top` painted over an opaque `bottom`, as a browser blends in sRGB. */
export function over(top: Rgba, bottom: Rgba): Rgba {
  const mix = (t: number, b: number) => t * top.a + b * (1 - top.a);
  return { r: mix(top.r, bottom.r), g: mix(top.g, bottom.g), b: mix(top.b, bottom.b), a: 1 };
}

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function luminance({ r, g, b }: Rgba): number {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG contrast ratio of two opaque colours. */
export function contrast(a: Rgba, b: Rgba): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/** The colour of every layer of a shadow token, in the order written. */
export function shadowColors(value: string): Rgba[] {
  return (value.match(/rgb\([^)]*\)/g) ?? []).map(parseColor);
}

const greys: Rgba[] = Array.from({ length: 256 }, (_, v) => ({ r: v, g: v, b: v, a: 1 }));

type Tokens = Record<string, string>;

/** The strongest dark and the strongest light speck of the grain, as colours laid over a face. */
const specks = [parseColor(grain.darkest), parseColor(grain.lightest)];

/** A material face as a module panel or a keycap shows it: under the grain. */
const GRAINED = 'grained:';
const grained = (name: string) => `${GRAINED}${name}`;

/**
 * The surfaces a part can sit on, as opaque colours: glass is resolved over every backdrop, and a grained
 * face is the plain face, the face under the darkest speck and the face under the lightest speck.
 */
function backgrounds(tokens: Tokens, name: string): Rgba[] {
  if (name.startsWith(GRAINED)) {
    const face = parseColor(tokens[name.slice(GRAINED.length)] ?? '');
    return [face, ...specks.map((speck) => over(speck, face))];
  }
  const value = parseColor(tokens[name] ?? '');
  return value.a < 1 ? greys.map((g) => over(value, g)) : [value];
}

export interface Pair {
  group: string;
  theme: 'light' | 'dark' | 'both';
  label: string;
  ratio: number;
  min: number;
  /** A ceiling, for an ornament that must stay quiet: `ratio` is then the highest one found, and `min` is 1. */
  max?: number;
}

/** The least a material's wall may differ from its face and from the ground it stands on (see *Lip* below). */
const LIP_MIN = 1.15;

const materials = ['cream', 'ink', 'orange', 'lilac', 'teal', 'coral'] as const;
/**
 * Every material face a part can sit on or print on: the six families and the default neutral, which is
 * cream in both themes (visual-refresh, decision 7) but has its own tokens, so it is checked by name.
 */
const faced = [...materials, 'neutral'] as const;
/** The accent materials: each can fill a track (slider, switch, progress), and each has a flat colour. */
const accents = ['orange', 'lilac', 'teal', 'coral'] as const;
const glassTints = ['surface', 'inset', 'raised', 'raised-hover', 'floating'] as const;
/** A field's own fill, at rest and under the pointer. Nothing but a field's text sits on it, so it is not a chrome surface. */
const fieldTints = ['field', 'field-hover'] as const;

/** Lowest ratio of one or two tones against every listed surface (two tones: the better one counts). */
function worst(tokens: Tokens, tones: string[], surfaces: string[]): number {
  let lowest = Infinity;
  for (const surface of surfaces) {
    for (const bg of backgrounds(tokens, surface)) {
      const best = Math.max(...tones.map((t) => contrast(over(parseColor(tokens[t] ?? ''), bg), bg)));
      lowest = Math.min(lowest, best);
    }
  }
  return lowest;
}

/** Lowest ratio of a tone against a stack of glass layers (bottom first), over every backdrop under the stack. */
function worstOnStack(tokens: Tokens, tone: string, layers: string[]): number {
  let lowest = Infinity;
  for (const grey of greys) {
    const bg = layers.reduce((under, layer) => over(parseColor(tokens[layer] ?? ''), under), grey);
    lowest = Math.min(lowest, contrast(over(parseColor(tokens[tone] ?? ''), bg), bg));
  }
  return lowest;
}

function themePairs(theme: 'light' | 'dark', tokens: Tokens): Pair[] {
  const pairs: Pair[] = [];
  const add = (group: string, label: string, tones: string[], surfaces: string[], min: number) =>
    pairs.push({ group, theme, label, ratio: worst(tokens, tones, surfaces), min });

  // A part that sits on a material sits on a module panel, whose face is grained.
  const faces = faced.flatMap((m) => [grained(`color-${m}-face`), grained(`color-${m}-face-top`)]);
  const glass = glassTints.map((t) => `color-glass-${t}`);
  const chrome = ['color-canvas', 'color-chassis', ...glass];

  // A module's text roles and a key's legend, on the grained face.
  for (const m of faced) {
    for (const role of ['text', 'text-muted']) {
      add('Text on materials', `${m} ${role} on face and face-top, at the grain's extremes`, [`color-${m}-${role}`], [grained(`color-${m}-face`), grained(`color-${m}-face-top`)], 4.5);
    }
  }
  // A module's lip and a key's wall are the material's wall colour, seen under its face and against what
  // the part stands on: the page canvas or a rack's chassis. The lip is an ornament, not a control's
  // boundary, so it owes no 3:1; the floor only keeps it from vanishing into either neighbour. It is set
  // above the step between the dark canvas and a glass card on it (1.10), the faintest the chrome relies on.
  for (const m of faced) {
    add('Lip', `${m} wall against its face`, [`color-${m}-wall`], [`color-${m}-face`], LIP_MIN);
    add('Lip', `${m} wall against the canvas and the chassis`, [`color-${m}-wall`], ['color-canvas', 'color-chassis'], LIP_MIN);
  }
  // A key's legend where its face is dished (keycap spec, *Anatomy*): the hollow's shade lies over the face
  // and the grain over both. Measured under the shade at full strength, at both ends of the face, plain and
  // under each of the two strongest specks. The dish's lighter line is a hairline at the face's edge, clear of the legend.
  const dish = parseColor(base['color-key-dish']);
  for (const m of faced) {
    const text = parseColor(tokens[`color-${m}-text`] ?? '');
    const dished = [`color-${m}-face`, `color-${m}-face-top`].map((face) => over(dish, parseColor(tokens[face] ?? '')));
    const ratio = Math.min(...dished.flatMap((face) => [face, ...specks.map((speck) => over(speck, face))]).map((face) => contrast(text, face)));
    pairs.push({ group: 'Keycap', theme, label: `${m} text (legend) on the dished face, at the grain's extremes`, ratio, min: 4.5 });
  }
  // A key bed (keycap spec, *Key bed*). Its boundary is the well's: the dark rim or the pale edge line on
  // every surface, which the *Edges* pair "lens-rim or well-edge" below measures. A focused key's ring
  // crosses the bed's floor, the well interior: one of its two tones reaches 3:1 there.
  add('Keycap', "focus ring or edge on a key bed's floor (well)", ['color-focus', 'color-focus-edge'], ['color-well'], 3);
  for (const role of ['text', 'text-muted', 'text-lilac', 'text-orange', 'text-teal', 'text-coral', 'text-success', 'text-warning', 'text-danger']) {
    add('Chrome text', `${role} on canvas, chassis and every glass tint`, [`color-${role}`], chrome, 4.5);
  }
  add('Contrast neutral', 'contrast-text on contrast-fill, its hover and pressed', ['color-contrast-text'], ['color-contrast-fill', 'color-contrast-fill-hover', 'color-contrast-fill-pressed'], 4.5);
  add('Tinted plates', 'plate-danger-text on plate-danger-hover', ['color-plate-danger-text'], ['color-plate-danger-hover'], 4.5);
  for (const plate of ['lilac', 'teal', 'coral', 'orange', 'success', 'warning', 'danger']) {
    add('Tinted plates', `plate-${plate}-text on plate-${plate}`, [`color-plate-${plate}-text`], [`color-plate-${plate}`], 4.5);
  }
  add('Focus', 'focus ring or edge on canvases, materials and glass', ['color-focus', 'color-focus-edge'], [...chrome, ...faces], 3);
  // An interactive flat colour card (card spec, *Contrast on flat cards*): its ring lies on the canvas
  // around the card, and its edge tone fills the gap against the card's own colour, at rest and on hover.
  pairs.push({
    group: 'Focus',
    theme,
    label: 'focus ring or edge on the flat colours and their hover',
    ratio: worst({ ...base, ...tokens }, ['color-focus', 'color-focus-edge'], accents.flatMap((a) => [`color-flat-${a}`, `color-flat-${a}-hover`])),
    min: 3,
  });
  // The shared edge of fields, checkboxes, radios, an on Toggle and a Kbd, on the canvas and on every glass
  // tint. Inset: an on Toggle's edge sits on a Toggle group's inset bed. Raised and its hover: a control in
  // a nested card, in an interactive card under the pointer, or in a hovered option row.
  add('Edges', 'glass-field-edge on canvas and every glass tint', ['color-glass-field-edge'], ['color-canvas', ...glass], 3);
  // The raised stacks that exist, by name. Each is bounded by its top layer in the pair above; they are
  // listed so that the figure of the case is on record.
  const onStacks = (label: string, stacks: string[][]) =>
    pairs.push({ group: 'Edges', theme, label, ratio: Math.min(...stacks.map((layers) => worstOnStack(tokens, 'color-glass-field-edge', layers))), min: 3 });
  onStacks('glass-field-edge in a nested card (raised over surface)', [['color-glass-surface', 'color-glass-raised']]);
  onStacks('glass-field-edge in a hovered nested card (raised-hover over surface)', [['color-glass-surface', 'color-glass-raised-hover']]);
  onStacks('glass-field-edge in a hovered option row (raised over surface or floating glass)', [
    ['color-glass-surface', 'color-glass-raised'],
    ['color-glass-floating', 'color-glass-raised'],
  ]);
  // A field's value and its placeholder (muted text at full strength) on its own fill, at rest and on hover.
  for (const role of ['text', 'text-muted']) {
    add('Fields', `${role} on the field fill and its hover`, [`color-${role}`], fieldTints.map((t) => `color-glass-${t}`), 4.5);
  }
  // Option row (visual-language *Option rows*). Selected, its title and description sit on the lilac plate,
  // and so does the control's contrast fill, which is its own boundary. The row's edge and its brackets are
  // the lilac text shade on the surface around the row, and an invalid row's edge the danger shade: boundaries,
  // so 3:1 (the chrome text pairs above hold both shades to 4.5:1 on the same surfaces).
  for (const role of ['text', 'text-muted']) {
    add('Option row', `${role} on the selected row (plate-lilac)`, [`color-${role}`], ['color-plate-lilac'], 4.5);
  }
  add('Option row', 'contrast-fill (the checked control) on the selected row (plate-lilac)', ['color-contrast-fill'], ['color-plate-lilac'], 3);
  for (const shade of ['lilac', 'danger']) {
    add('Option row', `text-${shade} (the row's edge${shade === 'lilac' ? ' and brackets' : ', invalid'}) on canvas and every glass tint`, [`color-text-${shade}`], ['color-canvas', ...glass], 3);
  }
  // A scroll area's thumb sits on whatever holds the area: the canvas, the chassis or any glass tint.
  for (const step of ['', '-active']) {
    add('Edges', `scroll-thumb${step} on canvases and every glass tint`, [`color-scroll-thumb${step}`], chrome, 3);
  }
  add('Edges', 'well interior or well-edge on canvases, materials and glass', ['color-well', 'color-well-edge'], [...chrome, ...faces], 3);
  add('Edges', 'lens-rim or well-edge on canvases, materials and glass', ['color-lens-rim', 'color-well-edge'], [...chrome, ...faces], 3);
  // A fader cap or slider thumb is cream in both themes with a dark outline: one of the two reaches
  // 3:1 on every surface, and the cream face reaches 3:1 against the dark groove under it (fader spec).
  add('Edges', 'cap outline or cream cap face on canvases, materials and glass', ['color-cap-outline', 'color-cream-face'], [...chrome, ...faces], 3);
  add('Edges', 'cream cap face on the groove (well)', ['color-cream-face'], ['color-well'], 3);
  add('Edges', 'well-edge against the well interior', ['color-well-edge'], ['color-well'], 3);
  // A knob is a pale aluminium cap in a dark collar on every surface (knob spec, *Accessibility*): the
  // collar or the cap (at the face's darker end) reaches 3:1 on each surface, and the cap against
  // the collar. The ink pointer reaches 3:1 at the face's darkest and brightest points (the highlight band).
  add('Knob', 'collar (well) or aluminium face on canvases, materials and glass', ['color-well', 'color-aluminium-face'], [...chrome, ...faces], 3);
  add('Knob', 'aluminium face against the collar (well)', ['color-aluminium-face'], ['color-well'], 3);
  add('Knob', 'aluminium wall (skirt) against the collar (well)', ['color-aluminium-wall'], ['color-well'], 3);
  add('Knob', 'aluminium pointer on face and face-top', ['color-aluminium-pointer'], ['color-aluminium-face', 'color-aluminium-face-top'], 3);
  for (const step of ['highlight', 'highlight-hover']) {
    const lit = over(parseColor(tokens[`color-aluminium-${step}`] ?? ''), parseColor(tokens['color-aluminium-face-top'] ?? ''));
    const ratio = contrast(parseColor(tokens['color-aluminium-pointer'] ?? ''), lit);
    pairs.push({ group: 'Knob', theme, label: `aluminium pointer on face-top under the ${step} band`, ratio, min: 3 });
  }
  // The dark finish is the reverse case (knob spec, *Accessibility*): a dark cap in the dark collar. On pale
  // surfaces the collar reaches 3:1 by itself; on dark ones the pale edge line round the collar does, and that
  // line stands out from the collar it surrounds. Both are the tones of any well, so the two `Edges` pairs
  // above hold them ("well interior or well-edge on canvases, materials and glass" and "well-edge against the
  // well interior"). What is the knob's own is the cream pointer: 3:1 at the face's darkest and brightest
  // points (the highlight band, at rest and on hover).
  add('Knob', 'dark finish: dark-metal pointer on face and face-top', ['color-dark-metal-pointer'], ['color-dark-metal-face', 'color-dark-metal-face-top'], 3);
  for (const step of ['highlight', 'highlight-hover']) {
    const lit = over(parseColor(tokens[`color-dark-metal-${step}`] ?? ''), parseColor(tokens['color-dark-metal-face-top'] ?? ''));
    const ratio = contrast(parseColor(tokens['color-dark-metal-pointer'] ?? ''), lit);
    pairs.push({ group: 'Knob', theme, label: `dark finish: dark-metal pointer on face-top under the ${step} band`, ratio, min: 3 });
  }
  // A rack ear's screws are ornaments (rack spec, *Screws*; visual-language *Ornament*): never more contrast
  // against the ear than the nearest control has against its panel. A control keeps at least 3:1, so 3:1 is
  // the ceiling for everything drawn of a screw, and the highest ratio is kept. The head: both ends of its
  // gradient, its brightest point (the hairline rim over the highlight over face-top) and the groove across
  // it. The slot: its fill, and its darkest point, the fill under the slot's own recess shadow and the head's
  // shadow, every layer at full strength (more than any pixel gets: the two fall at opposite ends of the
  // slot); and the head's shadow where it spills past the slot onto the ear.
  const ear = parseColor(tokens['color-chassis'] ?? '');
  const shade = (name: string, on: Rgba) => shadowColors(tokens[name] ?? '').reduce((under, layer) => over(layer, under), on);
  const screwTop = parseColor(tokens['color-screw-face-top'] ?? '');
  const screwLit = over(parseColor(tokens['color-screw-highlight'] ?? ''), screwTop);
  const screwPoints = [
    parseColor(tokens['color-screw-face'] ?? ''),
    screwTop,
    screwLit,
    over(parseColor(tokens['color-screw-rim'] ?? ''), screwLit),
    parseColor(tokens['color-screw-groove'] ?? ''),
  ];
  pairs.push({
    group: 'Rack',
    theme,
    label: 'screw head (face, face-top, its highlight, its rim over the highlight, its groove) against the ear (chassis), a ceiling',
    ratio: Math.max(...screwPoints.map((c) => contrast(c, ear))),
    min: 1,
    max: 3,
  });
  const slot = parseColor(tokens['color-slot'] ?? '');
  const slotPoints = [slot, shade('shadow-screw', shade('shadow-screw-slot', slot)), shade('shadow-screw', ear)];
  pairs.push({
    group: 'Rack',
    theme,
    label: 'screw slot (its fill, and under its recess shadow and the head\'s shadow) and the head\'s shadow on the ear, against the ear (chassis), a ceiling',
    ratio: Math.max(...slotPoints.map((c) => contrast(c, ear))),
    min: 1,
    max: 3,
  });
  // A lever switch (lever-switch spec, *Accessibility*). The lever's tip and rod end lie on the surface
  // itself and carry the state: its dark outline or its pale metal (at the rod's darkest edge, the
  // aluminium wall) reaches 3:1 on each surface. The collar or the nut (a shade darker than the lever,
  // from aluminium face to wall) bounds it, and the lever and nut stand out from the dark collar.
  add('Lever switch', 'lever outline or aluminium wall on canvases, materials and glass', ['color-cap-outline', 'color-aluminium-wall'], [...chrome, ...faces], 3);
  add('Lever switch', 'collar (well) or nut (aluminium wall) on canvases, materials and glass', ['color-well', 'color-aluminium-wall'], [...chrome, ...faces], 3);
  add('Lever switch', 'lever and nut (aluminium wall) against the collar (well)', ['color-aluminium-wall'], ['color-well'], 3);
  // Invalid: the collar's danger edge is two lines, the pale danger shade inside and a deep red outside,
  // so one of them reaches 3:1 on whatever surface the lever sits on.
  pairs.push({
    group: 'Lever switch',
    theme,
    label: 'invalid edge (danger-edge-deep or text-danger-on-dark) on canvases, materials and glass',
    ratio: worst({ ...base, ...tokens }, ['color-danger-edge-deep', 'color-text-danger-on-dark'], [...chrome, ...faces]),
    min: 3,
  });
  // A switch that is invalid (switch spec, *Accessibility*: the invalid edge at 3:1 against the surface, on
  // pale and dark faces). Its bezel takes the same two-tone edge, outside its dark rim: the pale danger
  // shade and, round it, the deep red. Cream is the default module in both themes, so the theme's own
  // danger text shade alone would fall to about 1.6:1 on a cream module in the dark theme.
  pairs.push({
    group: 'Switch',
    theme,
    label: 'invalid edge (danger-edge-deep or text-danger-on-dark) on canvases, materials and glass',
    ratio: worst({ ...base, ...tokens }, ['color-danger-edge-deep', 'color-text-danger-on-dark'], [...chrome, ...faces]),
    min: 3,
  });
  // The pale line is what tells the two-tone edge from the bezel's own dark rim, which it touches.
  pairs.push({
    group: 'Switch',
    theme,
    label: 'invalid edge: its pale line (text-danger-on-dark) against the dark rim (lens-rim) and the deep red',
    ratio: worst({ ...base, ...tokens }, ['color-text-danger-on-dark'], ['color-lens-rim', 'color-danger-edge-deep']),
    min: 3,
  });
  // Pad (pad spec, *Accessibility*). Unlit, the face is the smoked lens; its brightest point is the top
  // under its highlight, brighter still on hover (a second highlight layer). Lit, it is the light, at its
  // dimmest in the corners under the falloff. The legend is cream unlit and ink lit (the cream
  // material's text), each measured at its worst point; lit and unlit differ by 3:1 at those points.
  const lens = parseColor(tokens['color-lens'] ?? '');
  const lensHighlight = parseColor(tokens['color-lens-highlight'] ?? '');
  const padTop = over(lensHighlight, over(lensHighlight, lens));
  const padLights = ['on', 'pixel-orange', 'pixel-lilac'];
  const padCorner = (light: string) => over(parseColor(base['color-pad-falloff']), parseColor(tokens[`color-light-${light}`] ?? ''));
  for (const face of [over(lensHighlight, lens), padTop]) {
    const hover = face === padTop ? ', hovered' : '';
    pairs.push({ group: 'Pad', theme, label: `ink-text (legend) on the unlit face's top${hover}`, ratio: contrast(parseColor(tokens['color-ink-text'] ?? ''), face), min: 4.5 });
  }
  for (const light of padLights) {
    pairs.push({ group: 'Pad', theme, label: `cream-text (legend) on the lit face's corner (light-${light} under the falloff)`, ratio: contrast(parseColor(tokens['color-cream-text'] ?? ''), padCorner(light)), min: 4.5 });
    pairs.push({ group: 'Pad', theme, label: `lit face's corner (light-${light}) against the unlit face's hovered top`, ratio: contrast(padCorner(light), padTop), min: 3 });
    // A light of the module's own hue is held apart by the dark rim between the lit face and the panel.
    pairs.push({ group: 'Pad', theme, label: `lit face's corner (light-${light}) against the dark rim (lens rim)`, ratio: contrast(padCorner(light), parseColor(tokens['color-lens-rim'] ?? '')), min: 3 });
    // The halo starts with a thin ring of the full light right outside the well's edge line, so the
    // well's edges lie against the light itself wherever the halo is; the dark rim or the edge line
    // reaches 3:1 against it. (The focus ring is not measured on the halo: the halo steps aside while
    // the pad has keyboard focus.)
    add('Pad', `lens-rim or well-edge against the halo's ring (light-${light})`, ['color-lens-rim', 'color-well-edge'], [`color-light-${light}`], 3);
  }
  // A fader cap's index line is printed in the cream material's ink. At its brightest the face is a
  // plain cream face (the cream text pairs above cover it); at its darkest the dish's band lies over it.
  for (const face of ['face', 'face-top']) {
    const dished = over(parseColor(base['color-cap-dish']), parseColor(tokens[`color-cream-${face}`] ?? ''));
    const ratio = contrast(parseColor(tokens['color-cream-text'] ?? ''), dished);
    pairs.push({ group: 'Edges', theme, label: `cream-text (fader index line) on cream ${face} under the cap dish`, ratio, min: 3 });
  }
  // The fill's face carries its boundary; its wall is only a shade along the fill's top inner edge.
  for (const accent of accents) {
    add('Fills', `${accent} face on the track (well)`, [`color-${accent}-face`], ['color-well'], 3);
    add('Fills', `${accent} face-top on the track (well)`, [`color-${accent}-face-top`], ['color-well'], 3);
  }
  // A switch that is on: its cream cap sits on the fill of its tone, including the wall shade along
  // the fill's top edge. Cream on a pale accent can fall under 3:1, so the cap's dark outline carries it (switch spec).
  for (const accent of accents) {
    add('Fills', `cap outline or cream cap face on the ${accent} fill (switch on)`, ['color-cap-outline', 'color-cream-face'], [`color-${accent}-face`, `color-${accent}-face-top`, `color-${accent}-wall`], 3);
    // The cap's dark rim alone against the fill itself, at both ends of its gradient (switch spec, *Cap versus
    // the accent fill*): the cream face cannot be counted on there, on orange, the default fill, included.
    add('Fills', `cap outline (the cap's rim) alone on the ${accent} fill's face and face-top`, ['color-cap-outline'], [`color-${accent}-face`, `color-${accent}-face-top`], 3);
  }
  // A checked checkbox (and radio) is the contrast fill: its fill is its boundary.
  for (const step of ['', '-hover', '-pressed']) {
    add('Fills', `contrast-fill${step} (checked box) on canvas, surface and floating glass`, [`color-contrast-fill${step}`], ['color-canvas', 'color-glass-surface', 'color-glass-floating'], 3);
  }
  // The menu's highlight marker is drawn in the focus ring's main tone alone.
  add('Focus', 'focus ring alone on floating and raised glass (menu highlight marker)', ['color-focus'], ['color-glass-floating', 'color-glass-raised'], 3);
  // A highlighted destructive menu item keeps the marker on the danger plate.
  add('Focus', 'focus ring alone on the danger plate (destructive menu item marker)', ['color-focus'], ['color-plate-danger'], 3);
  for (const light of ['on', 'success', 'warning', 'danger']) {
    add('Lights', `light-${light} against the lens rim`, [`color-light-${light}`], ['color-lens-rim'], 3);
    // Lit and unlit must differ by 3:1 without the halo (led spec): the lens is measured over any face.
    add('Lights', `light-${light} against the unlit lens`, [`color-light-${light}`], ['color-lens'], 3);
    add('Lights', `light-${light} on display glass`, [`color-light-${light}`], ['color-display-glass'], 3);
  }
  // The unlit lens's highlight is its brightest point: a lit light must still differ from it by 3:1
  // (led spec, *Lit versus unlit*), so the state reads without the halo.
  const highlightedLens = over(parseColor(tokens['color-lens-highlight'] ?? ''), parseColor(tokens['color-lens'] ?? ''));
  for (const light of ['on', 'success', 'warning', 'danger']) {
    const ratio = contrast(parseColor(tokens[`color-light-${light}`] ?? ''), highlightedLens);
    pairs.push({ group: 'Lights', theme, label: `light-${light} against the unlit lens's highlight`, ratio, min: 3 });
  }
  // A pulsing Led at its low point (led-activity spec, *Pulse*): the core keeps led-pulse-low of its strength
  // over the full light colour. That dimmest core still differs from the unlit lens and its highlight by 3:1,
  // so a pulsing light never reads as off. (The halo only dims, so it never comes closer to text than lit.)
  const core = parseColor(tokens['color-light-core'] ?? '');
  const lowCore = { ...core, a: core.a * (Number.parseFloat(base['led-pulse-low']) / 100) };
  for (const light of ['on', 'success', 'warning', 'danger']) {
    const low = over(lowCore, parseColor(tokens[`color-light-${light}`] ?? ''));
    const ratio = Math.min(contrast(low, parseColor(tokens['color-lens'] ?? '')), contrast(low, highlightedLens));
    pairs.push({ group: 'Lights', theme, label: `light-${light} at the bottom of a pulse against the unlit lens and its highlight`, ratio, min: 3 });
  }
  for (const pixel of ['yellow', 'orange', 'lilac']) {
    add('Lights', `light-pixel-${pixel} on display glass`, [`color-light-pixel-${pixel}`], ['color-display-glass'], 4.5);
  }
  // Level meter (level-meter spec, *Accessibility*). A lit segment differs from an unlit cell by 3:1,
  // also under the glass's reflection band, which lightens the unlit cell more than it does the light.
  const reflected = (name: string) => over(parseColor(tokens['color-display-reflection'] ?? ''), parseColor(tokens[name] ?? ''));
  for (const light of ['pixel-yellow', 'success', 'warning', 'danger']) {
    add('Level meter', `light-${light} against an unlit segment (display cell)`, [`color-light-${light}`], ['color-display-cell'], 3);
    const ratio = contrast(reflected(`color-light-${light}`), reflected('color-display-cell'));
    pairs.push({ group: 'Level meter', theme, label: `light-${light} against an unlit segment, both under the reflection band`, ratio, min: 3 });
  }
  // The window's extent: its pale edge line against the dark glass inside and the ink bezel around it.
  add('Level meter', 'well-edge (window line) against display glass and the ink bezel', ['color-well-edge'], ['color-display-glass', 'color-ink-face', 'color-ink-face-top'], 3);
  // A grille hole, lit or at half brightness on the disc's edge, against an unlit hole and its own dark wall.
  for (const light of ['pixel-yellow', 'pixel-yellow-half']) {
    add('Level meter', `light-${light} against an unlit grille hole (lens)`, [`color-light-${light}`], ['color-lens'], 3);
    add('Level meter', `light-${light} against its hole's dark wall (lens rim)`, [`color-light-${light}`], ['color-lens-rim'], 3);
  }
  // Flip clock (flip-clock spec, *Accessibility*): cream digits on ink flaps, at the lighter upper half,
  // the lower half's gradient from its face to its wall, and under the glass's reflection band, which
  // covers the upper third of the window. The separator lights reach 3:1 against the well, also under the band.
  add('Flip clock', 'ink-text (digits) on the flap halves (ink face-top, face, wall)', ['color-ink-text'], ['color-ink-face-top', 'color-ink-face', 'color-ink-wall'], 4.5);
  for (const face of ['face-top', 'face']) {
    const ratio = contrast(reflected('color-ink-text'), reflected(`color-ink-${face}`));
    pairs.push({ group: 'Flip clock', theme, label: `ink-text (digits) on ink ${face}, both under the reflection band`, ratio, min: 4.5 });
  }
  add('Flip clock', 'light-pixel-orange (separator) against the well (display glass)', ['color-light-pixel-orange'], ['color-display-glass'], 3);
  pairs.push({
    group: 'Flip clock',
    theme,
    label: 'light-pixel-orange (separator) against the well, both under the reflection band',
    ratio: contrast(reflected('color-light-pixel-orange'), reflected('color-display-glass')),
    min: 3,
  });
  // Dot matrix (dot-matrix spec, *Accessibility*). Any display colour may light text, so each reaches
  // 4.5:1 against an unlit pixel (display cell) and the glass, also under the reflection band, which
  // lightens the unlit cell more than it does the light. Art pixels need 3:1, which this covers.
  for (const pixel of ['yellow', 'orange', 'lilac']) {
    add('Dot matrix', `light-pixel-${pixel} against an unlit pixel (display cell)`, [`color-light-pixel-${pixel}`], ['color-display-cell'], 4.5);
    for (const behind of ['color-display-cell', 'color-display-glass']) {
      const ratio = contrast(reflected(`color-light-pixel-${pixel}`), reflected(behind));
      pairs.push({ group: 'Dot matrix', theme, label: `light-pixel-${pixel} against ${behind.slice(6)}, both under the reflection band`, ratio, min: 4.5 });
    }
  }
  // Embossed label (embossed-label spec, *Depth* and *Tape against its surface*): the tape always carries the
  // pale well edge, so one of the two (the edge line or the deep tape itself) reaches 3:1 on whatever the label
  // sits on, an ink tape on an ink module included.
  for (const tone of labelTapes) {
    pairs.push({
      group: 'Embossed label',
      theme,
      label: `well-edge or label-tape-${tone} on canvases, materials and glass`,
      ratio: worst({ ...base, ...tokens }, ['color-well-edge', `color-label-tape-${tone}`], [...chrome, ...faces]),
      min: 3,
    });
  }
  // Gauge (gauge spec, *Accessibility*). Its dial is the default neutral, cream in both themes, on every
  // surface, and everything printed on it, and the needle above it, lies under the clear cover glass. Each
  // pair is measured at both ends of the dial's gradient, plain and under the glass's highlight at full
  // strength (its brightest point), which lies over the part and the dial alike.
  const all: Tokens = { ...base, ...tokens };
  const glazed = (part: string, dial: string) =>
    contrast(over(parseColor(tokens['color-cover-glass-highlight'] ?? ''), parseColor(all[part] ?? '')), over(parseColor(tokens['color-cover-glass-highlight'] ?? ''), parseColor(tokens[dial] ?? '')));
  const gauge = (label: string, part: string, min: number) => {
    pairs.push({ group: 'Gauge', theme, label: `${label} on the dial (neutral face and face-top)`, ratio: worst(all, [part], ['color-neutral-face', 'color-neutral-face-top']), min });
    const ratio = Math.min(glazed(part, 'color-neutral-face'), glazed(part, 'color-neutral-face-top'));
    pairs.push({ group: 'Gauge', theme, label: `${label} on the dial, both under the cover glass highlight`, ratio, min });
  };
  // Majors are printed in the same ink as the numbers, so the 4.5:1 text pair covers their 3:1.
  gauge('neutral-text (numbers, unit, major ticks)', 'color-neutral-text', 4.5);
  gauge('neutral-text-muted (minor ticks)', 'color-neutral-text-muted', 3);
  // The needle: the orange wall, single-tone, so the tip counts too (the orange face would fall under 3:1 on cream).
  gauge('gauge-needle (orange wall)', 'color-gauge-needle', 3);
  // The zone bands are printed on the cream dial in the status shades for pale backgrounds, in both themes.
  gauge('text-warning-on-light (warning band)', 'color-text-warning-on-light', 3);
  gauge('text-danger-on-light (danger band)', 'color-text-danger-on-light', 3);
  // Tube digits (tube-digits spec, *Accessibility*). The numeral's orange wire (its pale core only adds
  // contrast) reaches 4.5:1 against the well seen through the glass, at its worst: the lit glass's warm
  // tint at full strength, with the mesh over it. The decimal dot, the same light, reaches 3:1 there.
  const throughGlass = over(parseColor(tokens['color-tube-mesh'] ?? ''), over(parseColor(tokens['color-tube-glass-tint'] ?? ''), parseColor(tokens['color-display-glass'] ?? '')));
  for (const [part, min] of [['numeral wire', 4.5], ['decimal dot', 3]] as const) {
    const ratio = contrast(parseColor(tokens['color-light-pixel-orange'] ?? ''), throughGlass);
    pairs.push({ group: 'Tube digits', theme, label: `light-pixel-orange (${part}) against the well through the lit glass and the mesh`, ratio, min });
  }
  add('Tube digits', 'light-pixel-orange-core (numeral core) against the well (display glass)', ['color-light-pixel-orange-core'], ['color-display-glass'], 4.5);
  // Photo (photo spec, *Accessibility*). A print's caption is printed on the paper in the cream material's
  // text role, and a failed print shows its alt on the blank window in the same role. A failed screen shows
  // its alt in the ink material's text role on the blank dark tone, in front of the scanlines.
  add('Photo', 'cream-text (caption) on paper face', ['color-cream-text'], ['color-paper-face'], 4.5);
  add('Photo', 'cream-text (alt of a failed print) on the blank window', ['color-cream-text'], ['color-paper-blank'], 4.5);
  pairs.push({
    group: 'Photo',
    theme,
    label: 'ink-text (alt of a failed screen) on the blank screen',
    ratio: worst({ ...base, ...tokens }, ['color-ink-text'], ['color-photo-screen-blank']),
    min: 4.5,
  });
  return pairs;
}

/** The tones of an EmbossedLabel's tape, read from the tokens, so a new tape is checked as soon as it has its colour. */
const labelTapes = Object.keys(base).flatMap((name) => {
  const tone = /^color-label-tape-(.+)$/.exec(name)?.[1];
  return tone && tone !== 'sheen' && tone !== 'bottom-edge' ? [tone] : [];
});

export function contrastPairs(): Pair[] {
  const pairs: Pair[] = [];
  // Accent and status text shades are theme-independent: check each against both themes' materials.
  for (const shade of ['lilac', 'orange', 'teal', 'coral', 'success', 'warning', 'danger']) {
    for (const [side, m] of [['light', 'cream'], ['dark', 'ink']] as const) {
      const name = `color-text-${shade}-on-${side}`;
      let lowest = Infinity;
      for (const tokens of [light, dark] as Tokens[]) {
        for (const role of ['face', 'face-top']) {
          // A cream or an ink module's face is grained: the plain face and the face under each strongest speck.
          const face = parseColor(tokens[`color-${m}-${role}`] ?? '');
          for (const bg of [face, ...specks.map((speck) => over(speck, face))]) {
            lowest = Math.min(lowest, contrast(parseColor(base[name as keyof typeof base]), bg));
          }
        }
      }
      pairs.push({ group: 'Accent text', theme: 'both', label: `text-${shade}-on-${side} on ${m} face and face-top, at the grain's extremes`, ratio: lowest, min: 4.5 });
    }
  }
  // Flat colour (visual-language *Flat colour*): the text and muted text of a flat colour card, on its
  // colour and on the hover step of an interactive card. Flat, opaque and the same in both themes, so one
  // measurement each.
  for (const accent of accents) {
    for (const role of ['text', 'text-muted'] as const) {
      for (const step of ['', '-hover'] as const) {
        const ratio = contrast(parseColor(base[`color-flat-${accent}-${role}`]), parseColor(base[`color-flat-${accent}${step}`]));
        pairs.push({ group: 'Flat colour', theme: 'both', label: `flat-${accent}-${role} on flat-${accent}${step}`, ratio, min: 4.5 });
      }
    }
  }
  // Embossed label: the letters are the same pale off-white on every tape, which is the same in both themes.
  // Measured at the tape's plain face and at its lightest point, under the sheen band; the relief lines do not count.
  for (const tone of labelTapes) {
    const tape = parseColor(base[`color-label-tape-${tone}` as keyof typeof base]);
    const lit = over(parseColor(base['color-label-tape-sheen']), tape);
    const letter = parseColor(base['color-label-letter']);
    const ratio = Math.min(contrast(letter, tape), contrast(letter, lit));
    pairs.push({ group: 'Embossed label', theme: 'both', label: `label-letter on label-tape-${tone}, plain and under the sheen`, ratio, min: 4.5 });
  }
  return [...pairs, ...themePairs('light', light), ...themePairs('dark', dark)];
}

/** One speck of the grain image: its cell in the tile, and the colour it lays over the face. */
export interface Speck {
  x: number;
  y: number;
  colour: Rgba;
}

/**
 * The specks the grain token really draws, read back from its image: each `<path>` is one strength, and
 * its data is a list of one-pixel-high dashes (`M`/`m` moves and `h` runs, as tokens.ts writes them).
 */
export function grainSpecks(): Speck[] {
  const svg = decodeURIComponent(/^url\("data:image\/svg\+xml,(.*)"\)$/.exec(base['texture-grain'])?.[1] ?? '');
  const found: Speck[] = [];
  for (const [, stroke, opacity, d] of svg.matchAll(/<path stroke='(#[0-9a-f]{3})' stroke-opacity='([\d.]+)' d='([^']*)'\/>/g)) {
    const value = Number.parseInt((stroke ?? '').slice(1, 2), 16) * 17;
    const colour = { r: value, g: value, b: value, a: Number(opacity) };
    let x = 0;
    let y = 0;
    for (const [, command, a, b] of (d ?? '').matchAll(/([Mmh])(-?\d+)(?: (-?\d+))?/g)) {
      if (command === 'M') [x, y] = [Number(a), Number(b)];
      else if (command === 'm') [x, y] = [x + Number(a), y + Number(b)];
      else for (let run = Number(a); run > 0; run--) found.push({ x: x++, y, colour });
    }
  }
  return found;
}

export interface GrainBound {
  theme: 'light' | 'dark';
  label: string;
  /** The contrast of the strongest speck against the face directly under it, at its worst along the face. */
  ratio: number;
  max: number;
}

/** The grain's one bound (visual-language *Grain*): a ceiling on a speck's contrast with the face under it. */
export const GRAIN_MAX = 1.1;

/**
 * How far the strongest dark and the strongest light speck of the grain image stand from the face under
 * them, on every material in both themes: along the whole gradient of a module panel's face, and along a
 * key's face under its dish shade. Each must stay at or under `GRAIN_MAX`.
 */
export function grainBounds(): GrainBound[] {
  const drawn = grainSpecks().map((s) => s.colour);
  const strongest = [0, 255].map((value) => drawn.filter((c) => c.r === value).reduce((a, b) => (b.a > a.a ? b : a), { r: value, g: value, b: value, a: 0 }));
  const dish = parseColor(base['color-key-dish']);
  const steps = 16;
  return (
    [
      ['light', light],
      ['dark', dark],
    ] as const
  ).flatMap(([theme, tokens]) =>
    faced.flatMap((m) => {
      const top = parseColor(tokens[`color-${m}-face-top`]);
      const bottom = parseColor(tokens[`color-${m}-face`]);
      const along = Array.from({ length: steps + 1 }, (_, i) => over({ ...bottom, a: i / steps }, top));
      const faces = [...along, ...along.map((face) => over(dish, face))];
      return strongest.map((speck, i) => ({
        theme,
        label: `${i === 0 ? 'darkest' : 'lightest'} speck on the ${m} face (panel, and a key's dished face)`,
        ratio: Math.max(...faces.map((face) => contrast(over(speck, face), face))),
        max: GRAIN_MAX,
      }));
    }),
  );
}

/** Each glass tint laid over its theme's canvas, the colour its `-opaque` fallback should have. */
export function opaqueFallbacks(): { theme: string; tint: string; expected: Rgba; actual: Rgba }[] {
  return (
    [
      ['light', light],
      ['dark', dark],
    ] as const
  ).flatMap(([theme, tokens]) =>
    [...glassTints, ...fieldTints].map((t) => ({
      theme,
      tint: t,
      expected: over(parseColor(tokens[`color-glass-${t}`]), parseColor(tokens['color-canvas'])),
      actual: parseColor(tokens[`color-glass-${t}-opaque`]),
    })),
  );
}

/** A colour in OKLab (Björn Ottosson's matrices): lightness, the two opponent axes, and its hue in degrees. */
function oklab(colour: Rgba): { l: number; a: number; b: number; hue: number } {
  const [r, g, b] = [channel(colour.r), channel(colour.g), channel(colour.b)];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, a: A, b: B, hue: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 };
}

export interface HueDistance {
  theme: 'light' | 'dark';
  role: string;
  against: string;
  /** The smaller angle between the two OKLCH hues, in degrees. */
  hue: number;
  /** The distance between the two colours in OKLab, times 100: about 2 is a just noticeable difference. */
  distance: number;
}

/**
 * How far the warning and danger roles are from the orange face, the default fill (visual-refresh spec,
 * *Accessibility*): the light, the chrome text shade and the tinted plate (over its theme's canvas), each
 * against both ends of the orange gradient. A record for the PR that changes one of these colours, with
 * no minimum: contrast measures luminance and not hue, a status always comes with a text or an icon, and
 * the Switch story *OrangeBesideStatusColours* shows the same pairs side by side.
 */
export function hueDistances(): HueDistance[] {
  return (
    [
      ['light', light],
      ['dark', dark],
    ] as const
  ).flatMap(([theme, tokens]) => {
    const canvas = parseColor(tokens['color-canvas']);
    const roles = (['warning', 'danger'] as const).flatMap((status) => [`light-${status}`, `text-${status}`, `plate-${status}`] as const);
    return roles.flatMap((role) =>
      (['face-top', 'face'] as const).map((end) => {
        const a = oklab(over(parseColor(tokens[`color-${role}`]), canvas));
        const b = oklab(parseColor(tokens[`color-orange-${end}`]));
        const turn = Math.abs(a.hue - b.hue);
        return { theme, role, against: `orange ${end}`, hue: Math.min(turn, 360 - turn), distance: 100 * Math.hypot(a.l - b.l, a.a - b.a, a.b - b.b) };
      }),
    );
  });
}

if (import.meta.main) {
  const hex = ({ r, g, b }: Rgba) => `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`;
  console.log('| Group | Theme | Pair | Lowest ratio (highest for a ceiling) | Min |\n|---|---|---|---:|---:|');
  for (const p of contrastPairs()) {
    const flag = p.ratio < p.min || (p.max !== undefined && p.ratio > p.max) ? ' FAIL' : '';
    console.log(`| ${p.group} | ${p.theme} | ${p.label} | ${p.ratio.toFixed(2)}${flag} | ${p.max === undefined ? p.min : `at most ${p.max}`} |`);
  }
  console.log('\nGrain: the strongest specks against the face under them (a ceiling):\n\n| Theme | Speck | Highest ratio | Max |\n|---|---|---:|---:|');
  for (const b of grainBounds()) console.log(`| ${b.theme} | ${b.label} | ${b.ratio.toFixed(3)}${b.ratio > b.max ? ' FAIL' : ''} | ${b.max} |`);
  console.log('\nStatus colours against the orange face (a record, no minimum):\n\n| Theme | Role | Against | Hue apart (OKLCH) | Distance (OKLab × 100) |\n|---|---|---|---:|---:|');
  for (const d of hueDistances()) console.log(`| ${d.theme} | ${d.role} | ${d.against} | ${d.hue.toFixed(0)}° | ${d.distance.toFixed(0)} |`);
  console.log('\nOpaque fallbacks (tint over canvas):');
  for (const f of opaqueFallbacks()) console.log(`  ${f.theme} ${f.tint}: expected ${hex(f.expected)}, token ${hex(f.actual)}`);
}
