/**
 * The numerals of TubeDigits, drawn for fader-ui as bent wires (tube-digits spec, *Glyphs*): one
 * stroke path per character, of even width with round ends and joins, on a 12 × 20 cell (3 : 5).
 * Original work, released under the repository's MIT licence; not traced from any typeface, tube
 * or other product's artwork. The stroke's centre line keeps 1.5 units from the cell's edges, so a
 * round end never leaves the cell at the stroke widths the component draws.
 */
export const GLYPH_WIDTH = 12;
export const GLYPH_HEIGHT = 20;

export const GLYPHS: Readonly<Record<string, string>> = {
  // A tall stadium: two half circles joined by straight sides.
  '0': 'M6 1.5A4.5 4.5 0 0 1 10.5 6V14A4.5 4.5 0 0 1 1.5 14V6A4.5 4.5 0 0 1 6 1.5Z',
  // A stem with a short flag at the top.
  '1': 'M3.4 4.6L7 1.5V18.5',
  // A hooked top that sweeps down to the left, then a flat base.
  '2': 'M1.7 5.8C1.7 3.2 3.6 1.5 6 1.5C8.5 1.5 10.3 3.2 10.3 5.8C10.3 9.4 5.5 12.6 1.5 18.5H10.5',
  // A flat top, a diagonal down to the middle, then an open lower bowl.
  '3': 'M2 1.5H10L5.5 8.6C8.6 8.4 10.5 10.6 10.5 13.6C10.5 16.6 8.4 18.5 5.8 18.5C3.8 18.5 2.3 17.6 1.5 16',
  // A stem on the right, a diagonal from its top, a crossbar.
  '4': 'M8.5 18.5V1.5L1.5 13.5H10.5',
  // A flat top, a short drop, then an open lower bowl.
  '5': 'M10 1.5H2.6L2 9C3.1 8.2 4.4 7.8 5.8 7.8C8.6 7.8 10.5 10.2 10.5 13.2C10.5 16.4 8.4 18.5 5.6 18.5C3.8 18.5 2.4 17.7 1.5 16.4',
  // A curve from the upper right down into a closed lower loop.
  '6': 'M9.2 2.4C8.3 1.8 7.2 1.5 6.2 1.5C3.2 1.5 1.5 5.2 1.5 11.6C1.5 16 3.4 18.5 6 18.5C8.7 18.5 10.5 16.4 10.5 13.5C10.5 10.6 8.7 8.6 6.1 8.6C4 8.6 2.3 10 1.6 12',
  // A flat top and a long, slightly curved descender.
  '7': 'M1.5 1.5H10.5C7 6.5 5 12 4.5 18.5',
  // Two stacked loops, the upper one smaller, touching in the middle.
  '8':
    'M6 1.5C8.2 1.5 9.9 3.2 9.9 5.4C9.9 7.6 8.2 9.3 6 9.3C3.8 9.3 2.1 7.6 2.1 5.4C2.1 3.2 3.8 1.5 6 1.5Z' +
    'M6 8.7C8.5 8.7 10.5 10.9 10.5 13.6C10.5 16.3 8.5 18.5 6 18.5C3.5 18.5 1.5 16.3 1.5 13.6C1.5 10.9 3.5 8.7 6 8.7Z',
  // A closed upper loop with a curve down to the lower left.
  '9': 'M2.8 17.6C3.7 18.2 4.8 18.5 5.8 18.5C8.8 18.5 10.5 14.8 10.5 8.4C10.5 4 8.6 1.5 6 1.5C3.3 1.5 1.5 3.6 1.5 6.5C1.5 9.4 3.3 11.4 5.9 11.4C8 11.4 9.7 10 10.4 8',
  // A short bar across the middle.
  '-': 'M2.5 10.5H9.5',
};
