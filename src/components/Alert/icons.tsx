import type { ReactNode } from 'react';

/*
 * The status glyphs of Alert, drawn for fader-ui (clean-room rule 17, ATTRIBUTION.md). Each tone has
 * its own outline (circle, circle, triangle, octagon) and its own mark (i, check, !), so the status
 * reads without its colour. They take the text colour and are hidden from assistive technology:
 * the plate around them carries the name.
 */

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

/** A circle with a lower-case i: a note that reports no status. */
export function NoteGlyph() {
  return (
    <Glyph>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 9v4.75" />
      <circle cx="10" cy="6.4" r="0.6" fill="currentColor" />
    </Glyph>
  );
}

/** A circle with a check mark. */
export function SuccessGlyph() {
  return (
    <Glyph>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M6.75 10.25l2.25 2.25 4.25-4.75" />
    </Glyph>
  );
}

/** A triangle with an exclamation mark. */
export function WarningGlyph() {
  return (
    <Glyph>
      <path d="M10 3.25l7.25 12.75H2.75z" />
      <path d="M10 8.25v3.5" />
      <circle cx="10" cy="13.85" r="0.6" fill="currentColor" />
    </Glyph>
  );
}

/** An octagon with an exclamation mark; sharp corners, so it does not read as the note's circle. */
export function DangerGlyph() {
  return (
    <Glyph>
      <path d="M7.1 2.75h5.8l4.1 4.1v5.8l-4.1 4.1H7.1l-4.1-4.1v-5.8z" strokeLinejoin="miter" />
      <path d="M10 6.5v4.25" />
      <circle cx="10" cy="13.25" r="0.6" fill="currentColor" />
    </Glyph>
  );
}
