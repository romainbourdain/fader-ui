import { useDirection } from '@base-ui/react/direction-provider';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type CSSProperties,
} from 'react';
import { useFlashGuard } from '../LevelMeter/useFlashGuard';
import styles from './DotMatrix.module.css';
import { ELLIPSIS, GLYPH_ADVANCE, GLYPH_HEIGHT, GLYPH_WIDTH, LINE_ADVANCE, glyphFor } from './glyphs';

// The library build keeps `process.env.NODE_ENV` (Vite library mode) for the consumer's bundler to
// replace, so development warnings disappear from production builds.
declare const process: { env: { NODE_ENV?: string } };

export type DotMatrixSize = 'medium' | 'large';
/** A display colour (visual-language *Display pixels*). */
export type DotMatrixTone = 'yellow' | 'orange' | 'lilac';
export type DotMatrixAlign = 'start' | 'center' | 'end';

/**
 * One frame of pixel art: one string per row, one character per pixel. `.` is unlit; `y`, `o` and
 * `l` light the pixel in pale yellow, orange or lilac. Any other character (a space included) is
 * drawn unlit and logs a development warning.
 */
export type DotMatrixBitmap = readonly string[];

/** A frame of an animation that holds for its own time (to hold a blink, for example). */
export interface DotMatrixFrame {
  bitmap: DotMatrixBitmap;
  /** How long this frame shows, in ms. Defaults to the screen's `frameDuration`. */
  duration?: number;
}

const DEFAULT_COLUMNS = 60;
const DEFAULT_ROWS = 11;
const MAX_CELLS = 128;
/** The default time a frame shows, in ms. */
const DEFAULT_FRAME_DURATION = 150;
/** Scrolling text moves one column per step, at about 15 columns a second. */
const SCROLL_STEP = 1000 / 15;
/** The shortest frame time accepted, in ms, so a zero or negative duration cannot spin. */
const MIN_FRAME_DURATION = 16;

/** One character per pixel: unlit, or lit in a display colour. */
type Code = '.' | 'y' | 'o' | 'l';
const TONE_CODE: Record<DotMatrixTone, Code> = { yellow: 'y', orange: 'o', lilac: 'l' };
const CODE_TONE: Record<Exclude<Code, '.'>, DotMatrixTone> = { y: 'yellow', o: 'orange', l: 'lilac' };
const isCode = (char: string): char is Code => char === '.' || char === 'y' || char === 'o' || char === 'l';

const clampCells = (value: number | undefined, fallback: number) =>
  Math.round(Math.min(MAX_CELLS, Math.max(1, Number.isFinite(value) ? (value as number) : fallback)));

/** Columns a run of `count` glyphs covers: the blank column after the last one is not counted. */
const textWidth = (count: number) => (count > 0 ? count * GLYPH_ADVANCE - 1 : 0);

/** A screen of unlit pixels. */
const blankPicture = (columns: number, rows: number): Code[] => Array.from({ length: columns * rows }, () => '.');

function drawGlyphs(picture: Code[], columns: number, rows: number, chars: readonly string[], x: number, y: number, code: Code) {
  chars.forEach((char, i) => {
    const glyph = glyphFor(char);
    const left = x + i * GLYPH_ADVANCE;
    for (let row = 0; row < GLYPH_HEIGHT; row++) {
      const top = y + row;
      if (top < 0 || top >= rows) continue;
      for (let col = 0; col < GLYPH_WIDTH; col++) {
        const at = left + col;
        if (at >= 0 && at < columns && glyph[row]?.[col] === '#') picture[top * columns + at] = code;
      }
    }
  });
}

/**
 * The glyphs of a line that fit in `columns`. A cut line (or the last line kept when later lines
 * are dropped) ends with the ellipsis, in place of its last visible glyph when there is no room.
 */
function fitLine(chars: readonly string[], columns: number, cut: boolean): readonly string[] {
  const fit = Math.max(1, Math.floor((columns + 1) / GLYPH_ADVANCE));
  if (chars.length <= fit && !cut) return chars;
  if (chars.length < fit) return [...chars, ELLIPSIS];
  return [...chars.slice(0, fit - 1), ELLIPSIS];
}

/** Where a line of `width` columns starts, for an alignment; right to left mirrors start and end. */
function lineStart(width: number, columns: number, align: DotMatrixAlign, rtl: boolean): number {
  if (align === 'center') return Math.floor((columns - width) / 2);
  return (align === 'end') !== rtl ? columns - width : 0;
}

/** Still text: lines stacked while rows allow, centred vertically, each aligned and clipped. */
function stillText(lines: readonly (readonly string[])[], columns: number, rows: number, align: DotMatrixAlign, rtl: boolean, code: Code): Code[] {
  const picture = blankPicture(columns, rows);
  const room = Math.max(1, Math.floor((rows + 1) / LINE_ADVANCE));
  const kept = lines.slice(0, room);
  const dropped = lines.length > room;
  const fitted = kept.map((line, i) => fitLine(line, columns, dropped && i === kept.length - 1));
  const top = Math.floor((rows - (fitted.length * LINE_ADVANCE - 1)) / 2);
  fitted.forEach((line, i) => {
    drawGlyphs(picture, columns, rows, line, lineStart(textWidth(line.length), columns, align, rtl), top + i * LINE_ADVANCE, code);
  });
  return picture;
}

/** The characters of the bitmaps that are not pixel codes, each once. */
function invalidChars(bitmaps: readonly DotMatrixBitmap[]): string {
  const found = new Set<string>();
  for (const bitmap of bitmaps) for (const line of bitmap) for (const char of line) if (!isCode(char)) found.add(char);
  return [...found].join('');
}

/** A bitmap, centred on the grid (clipped on every side when larger). Unknown characters are unlit. */
function drawBitmap(bitmap: DotMatrixBitmap, columns: number, rows: number): Code[] {
  const picture = blankPicture(columns, rows);
  const width = Math.max(0, ...bitmap.map((row) => row.length));
  const top = Math.floor((rows - bitmap.length) / 2);
  const left = Math.floor((columns - width) / 2);
  bitmap.forEach((line, r) => {
    for (let c = 0; c < line.length; c++) {
      const char = line[c] as string;
      const code = isCode(char) ? char : '.';
      const y = top + r;
      const x = left + c;
      if (y >= 0 && y < rows && x >= 0 && x < columns) picture[y * columns + x] = code;
    }
  });
  return picture;
}

/**
 * The frames a screen plays: their count, how long each shows, the picture of each, and the index
 * the loop goes back to after the last one it plays (scrolling text loops without its final frame).
 */
interface Sequence {
  /** Changes whenever the content changes, so playback starts again. */
  key: string;
  count: number;
  /** Frames a loop plays: all of them, or for scrolling text all but the final frame. */
  loopLength: number;
  duration: (index: number) => number;
  draw: (index: number) => Code[];
}

const frameBitmap = (frame: DotMatrixBitmap | DotMatrixFrame): DotMatrixBitmap => ('bitmap' in frame ? frame.bitmap : (frame as DotMatrixBitmap));
const frameDurationOf = (frame: DotMatrixBitmap | DotMatrixFrame, fallback: number) =>
  'bitmap' in frame && frame.duration != null ? frame.duration : fallback;

function textSequence(text: string, columns: number, rows: number, align: DotMatrixAlign, scroll: boolean, rtl: boolean, code: Code): Sequence {
  // Playback starts again when the text or the grid changes, not on a colour or alignment change.
  const key = `text:${columns}x${rows}:${scroll}:${text}`;
  const still = (lines: readonly (readonly string[])[], alignment: DotMatrixAlign) => stillText(lines, columns, rows, alignment, rtl, code);
  if (!scroll) {
    const lines = text.split(/\r?\n/).map((line) => Array.from(line));
    return { key, count: 1, loopLength: 1, duration: () => SCROLL_STEP, draw: () => still(lines, align) };
  }
  // Scrolling is single line: a line break shows as a space.
  const chars = Array.from(text.replace(/\r?\n/g, ' '));
  const width = textWidth(chars.length);
  if (width <= columns) return { key, count: 1, loopLength: 1, duration: () => SCROLL_STEP, draw: () => still([chars], align) };
  // Steps 0 to columns + width - 1: the text enters at the inline end, one column per step, until it
  // has left at the inline start. The final step shows it at its start position, clipped.
  const steps = columns + width;
  const top = Math.floor((rows - GLYPH_HEIGHT) / 2);
  return {
    key,
    count: steps + 1,
    loopLength: steps,
    duration: () => SCROLL_STEP,
    draw: (index) => {
      if (index >= steps) return still([chars], 'start');
      const picture = blankPicture(columns, rows);
      const x = rtl ? 1 - width + index : columns - 1 - index;
      drawGlyphs(picture, columns, rows, chars, x, top, code);
      return picture;
    },
  };
}

function framesSequence(frames: readonly (DotMatrixBitmap | DotMatrixFrame)[], frameDuration: number, columns: number, rows: number): Sequence {
  const key = `frames:${columns}x${rows}:${frameDuration}:${frames
    .map((frame) => `${frameBitmap(frame).join('/')}@${frameDurationOf(frame, frameDuration)}`)
    .join(';')}`;
  const count = Math.max(1, frames.length);
  return {
    key,
    count,
    loopLength: count,
    duration: (index) => {
      const frame = frames[index];
      return frame ? frameDurationOf(frame, frameDuration) : frameDuration;
    },
    draw: (index) => {
      const frame = frames[index];
      return frame ? drawBitmap(frameBitmap(frame), columns, rows) : blankPicture(columns, rows);
    },
  };
}

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const motionQuery = () => (typeof window === 'undefined' || !window.matchMedia ? undefined : window.matchMedia(REDUCED_MOTION));
const subscribeReducedMotion = (onChange: () => void) => {
  const query = motionQuery();
  query?.addEventListener('change', onChange);
  return () => query?.removeEventListener('change', onChange);
};
const reducedMotionNow = () => motionQuery()?.matches ?? false;
const reducedMotionOnServer = () => false;

// A layout effect corrects the direction before the browser paints; on the server there is no paint.
const useBeforePaint = typeof document === 'undefined' ? useEffect : useLayoutEffect;

type DivProps = ComponentProps<'div'>;

interface DotMatrixOwnProps
  extends Omit<DivProps, 'className' | 'style' | 'children' | 'color' | 'role' | 'aria-label' | 'aria-labelledby' | 'aria-hidden'> {
  /** Columns of pixels, 1 to 128 (default 60: one line of ten characters). */
  columns?: number | undefined;
  /** Rows of pixels, 1 to 128 (default 11: one line of text with a blank row above and below). */
  rows?: number | undefined;
  /** `medium` (default) or `large` (twice the pixel pitch). The screen's size is the grid times the pitch. */
  size?: DotMatrixSize;
  /**
   * Whether playback (scrolling text, frames) advances; `false` pauses and `true` resumes. Default
   * `true`. Playback over five seconds MUST come with a visible control that drives it (WCAG 2.2.2).
   * Under reduced motion the screen shows the final frame and stays still whatever this says.
   */
  playing?: boolean;
  /** Plays the frames or the scrolling text again and again instead of stopping on the final frame. */
  loop?: boolean;
  /**
   * Shows this frame (a frame index, or a scrolling step) and stops playback while set, for stories
   * and visual tests. Scrolling text's last step is its final frame, the text at its start position.
   */
  frame?: number | undefined;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

interface TextContent {
  /**
   * The text the screen spells in its pixel font. It is also present as visually hidden real text,
   * read in place by screen readers. Keep it short (a word, a number): pixel text cannot be resized.
   * Without text, bitmap or frames, the screen is blank: on, but empty.
   */
  text?: string | undefined;
  /** The colour the text lights in (default `yellow`). */
  tone?: DotMatrixTone;
  /** Where lines sit across the screen (default `start`); mirrored in a right-to-left container. */
  align?: DotMatrixAlign;
  /**
   * Scrolls text wider than the screen across it on one line, from the inline end, then stops on it
   * at its start position (or loops with `loop`).
   */
  scroll?: boolean;
  /** Hides the screen from assistive technology, when its text is also given as visible text nearby. */
  decorative?: boolean;
  bitmap?: never;
  frames?: never;
  frameDuration?: never;
  'aria-label'?: never;
  'aria-labelledby'?: never;
}

/** Pixel art is an image with a name describing the picture (or the whole animation), or decorative. */
type ArtName =
  | { 'aria-label': string; 'aria-labelledby'?: string; decorative?: false }
  | { 'aria-label'?: string; 'aria-labelledby': string; decorative?: false }
  | {
      /** Hides the screen from assistive technology: the picture says nothing the page needs. */
      decorative: true;
      'aria-label'?: never;
      'aria-labelledby'?: never;
    };

interface ArtExclusions {
  text?: never;
  tone?: never;
  align?: never;
  scroll?: never;
}

type BitmapContent = ArtExclusions &
  ArtName & {
    /** One frame of pixel art, centred on the grid (clipped when larger). */
    bitmap: DotMatrixBitmap;
    frames?: never;
    frameDuration?: never;
  };

type FramesContent = ArtExclusions &
  ArtName & {
    /** Pixel art frames played in order, once (or looped with `loop`), stopping on the last. */
    frames: readonly (DotMatrixBitmap | DotMatrixFrame)[];
    /** How long each frame shows, in ms, unless the frame sets its own (default 150). */
    frameDuration?: number | undefined;
    bitmap?: never;
  };

export type DotMatrixProps = DotMatrixOwnProps & (TextContent | BitmapContent | FramesContent);

/**
 * A small pixel screen behind dark glass, in a thick ink bezel, that shows a short text in fader-ui's
 * own pixel font, or pixel art, still or animated. It is presentational: the pixels are hidden from
 * assistive technology, and the text (or the picture's name) is given as a text alternative.
 */
export function DotMatrix(props: DotMatrixProps) {
  const {
    columns: columnsProp,
    rows: rowsProp,
    size = 'medium',
    playing = true,
    loop = false,
    frame,
    text,
    tone = 'yellow',
    align = 'start',
    scroll = false,
    bitmap,
    frames,
    frameDuration = DEFAULT_FRAME_DURATION,
    decorative = false,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    className,
    ...rest
  } = props;

  const columns = clampCells(columnsProp, DEFAULT_COLUMNS);
  const rows = clampCells(rowsProp, DEFAULT_ROWS);
  const art = bitmap != null || frames != null;

  // Right to left when Base UI's DirectionProvider says so, or when the container's computed
  // direction is rtl, so a plain `dir="rtl"` ancestor mirrors alignment and scrolling as well.
  const contextDirection = useDirection();
  const [computedRtl, setComputedRtl] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  // Read when the screen mounts and when its text changes, not on every scroll step.
  const directionKey = `${columnsProp}:${rowsProp}:${text}`;
  useBeforePaint(() => {
    const node = screen.current;
    if (node) setComputedRtl(getComputedStyle(node).direction === 'rtl');
  }, [directionKey]);
  const rtl = contextDirection === 'rtl' || computedRtl;

  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, reducedMotionNow, reducedMotionOnServer);

  const duration = Math.max(MIN_FRAME_DURATION, Number.isFinite(frameDuration) ? frameDuration : DEFAULT_FRAME_DURATION);
  const sequence =
    frames != null
      ? framesSequence(frames, duration, columns, rows)
      : bitmap != null
        ? framesSequence([bitmap], duration, columns, rows)
        : textSequence(text ?? '', columns, rows, align, scroll, rtl, TONE_CODE[tone] ?? 'y');
  const last = sequence.count - 1;

  // Playback position, reset whenever the content changes.
  const [progress, setProgress] = useState({ key: sequence.key, step: 0 });
  const step = progress.key === sequence.key ? Math.min(progress.step, last) : 0;

  const pinned = frame != null && Number.isFinite(frame);
  const auto = !pinned && playing && !reducedMotion && sequence.count > 1;
  const advancing = auto && (loop || step < last);
  const index = pinned ? Math.min(last, Math.max(0, Math.round(frame))) : reducedMotion ? last : step;
  const ended = index === last && !advancing;

  const { key, loopLength } = sequence;
  const wait = Math.max(MIN_FRAME_DURATION, sequence.duration(step));
  useEffect(() => {
    if (!advancing) return;
    const timer = setTimeout(() => {
      // Once: on to the final frame. Looping: back to the start after the last frame of the loop.
      setProgress({ key, step: !loop ? step + 1 : step + 1 < loopLength ? step + 1 : 0 });
    }, wait);
    return () => clearTimeout(timer);
  }, [advancing, key, step, loop, loopLength, wait]);

  const target = sequence.draw(index).join('');

  // Checked over every frame, so a looping animation warns once, not on each pass.
  const invalid = useMemo(() => invalidChars(frames != null ? frames.map(frameBitmap) : bitmap != null ? [bitmap] : []), [frames, bitmap]);
  useEffect(() => {
    if (invalid && process.env.NODE_ENV !== 'production') {
      console.warn(`fader-ui DotMatrix: bitmap characters ${JSON.stringify(invalid)} are not pixel codes (. y o l) and are drawn unlit.`);
    }
  }, [invalid]);

  // The pixels, which the flash guard measures at their rendered size; it returns the picture to draw.
  const cells = useRef<HTMLDivElement>(null);
  const setCells = useCallback((node: HTMLDivElement | null) => {
    cells.current = node;
  }, []);
  const shown = useFlashGuard(target, cells);

  const a11y = decorative
    ? { 'aria-hidden': true }
    : art
      ? { role: 'img', 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledby }
      : {};

  return (
    <div
      {...rest}
      {...a11y}
      data-size={size}
      data-tone={art ? undefined : tone}
      data-playing={advancing ? 'true' : 'false'}
      data-ended={ended ? '' : undefined}
      className={className ? `${styles.root} ${className}` : styles.root}
      style={{ '--_columns': columns, '--_rows': rows } as CSSProperties}
    >
      {!art && !decorative && text ? <span className={styles.text}>{text}</span> : null}
      <div ref={screen} className={styles.bezel} aria-hidden>
        <div className={styles.glass}>
          <div ref={setCells} className={styles.grid}>
            {Array.from(shown, (code, i) => (
              <span key={i} className={styles.pixel} data-lit={code === '.' ? undefined : CODE_TONE[code as Exclude<Code, '.'>]} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
