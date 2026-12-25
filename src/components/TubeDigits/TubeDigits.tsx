import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ComponentProps } from 'react';
import { useFlashGuard } from '../LevelMeter/useFlashGuard';
import { GLYPHS } from './glyphs';
import styles from './TubeDigits.module.css';

export type TubeDigitsAnnounce = 'off' | 'polite';
export type TubeDigitsRole = 'group' | 'timer';

// The library build keeps `process.env.NODE_ENV` (Vite library mode) for the consumer's bundler to
// replace, so development warnings disappear from production builds.
declare const process: { env: { NODE_ENV?: string } };

/** Characters that take a tube. A space is an unlit tube. */
const TUBE_CHARS = /^[0-9 -]$/;

/** A value that changed stays unannounced until it has been the same for this long, in ms. */
const SETTLE = 1000;
/** The shortest time between two announcements, in ms: a value that keeps changing speaks this often at most. */
const SPACING = 5000;
/** How long an announcement stays in the live region before it is emptied, in ms. */
const CLEAR = 2000;
/**
 * How many old numerals may still be fading out in one tube. When changes come faster than a fade,
 * the oldest (the dimmest) is dropped, so a fast counter never piles up layers.
 */
const MAX_FADING = 2;

interface Tube {
  /** The character it lights: a digit, `-`, or a space (unlit). */
  char: string;
  /** Whether its decimal dot is lit. */
  dot: boolean;
  /** A separator (`:`) stands in the gap before it, or after it for a separator that ends the value. */
  separator?: 'before' | 'after' | undefined;
}

interface Parsed {
  tubes: Tube[];
  /** The value as drawn: characters that cannot be shown read as spaces. */
  text: string;
  /** Characters that cannot be shown, for the development warning. */
  invalid: string;
}

/**
 * Splits the value into tubes. `.` lights the dot of the tube before it (an unlit one included); `:`
 * puts a separator in the gap before the next tube. A `.` with no tube before it, or whose tube
 * already has its dot, and any other character, become an unlit tube (tube-digits spec, *Data model*).
 */
function parse(value: string): Parsed {
  const tubes: Tube[] = [];
  let text = '';
  let invalid = '';
  // A `:` waiting for the tube after it; a `.` right after a `:` has no tube to attach to.
  let separator = false;
  const unlit = (char: string) => {
    invalid += char;
    tubes.push({ char: ' ', dot: false, ...(separator ? { separator: 'before' as const } : {}) });
    separator = false;
    text += ' ';
  };
  for (const char of value) {
    if (char === ':') {
      separator = true;
      text += char;
      continue;
    }
    const last = tubes[tubes.length - 1];
    if (char === '.') {
      if (last && !separator && !last.dot) {
        last.dot = true;
        text += char;
      } else unlit(char);
      continue;
    }
    if (!TUBE_CHARS.test(char)) {
      unlit(char);
      continue;
    }
    tubes.push({ char, dot: false, ...(separator ? { separator: 'before' as const } : {}) });
    separator = false;
    text += char;
  }
  // A value that ends with `:` draws its separator after the last tube.
  const last = tubes[tubes.length - 1];
  if (separator && last && !last.separator) last.separator = 'after';
  return { tubes, text, invalid };
}

/*
 * The picture the flash guard holds: one character per tube, its numeral's code plus flags for its dot
 * and for a separator before or after it. A change of numeral, dot or lit state changes the tube's
 * character, and the separators are drawn from the same picture as the numerals, never ahead of them.
 */
const DOT = 0x100;
const SEPARATOR_BEFORE = 0x200;
const SEPARATOR_AFTER = 0x400;
const pictureOf = (tubes: Tube[]) =>
  tubes
    .map((t) =>
      String.fromCharCode(
        t.char.charCodeAt(0) + (t.dot ? DOT : 0) + (t.separator === 'before' ? SEPARATOR_BEFORE : t.separator === 'after' ? SEPARATOR_AFTER : 0),
      ),
    )
    .join('');
function tubeOf(code: string): Tube {
  const n = code.charCodeAt(0);
  return {
    char: String.fromCharCode(n & 0xff),
    dot: (n & DOT) !== 0,
    separator: n & SEPARATOR_BEFORE ? 'before' : n & SEPARATOR_AFTER ? 'after' : undefined,
  };
}

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const reducedMotionQuery = () => (typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(REDUCED_MOTION) : null);
function subscribeReducedMotion(onChange: () => void) {
  const query = reducedMotionQuery();
  query?.addEventListener('change', onChange);
  return () => query?.removeEventListener('change', onChange);
}
const prefersReducedMotion = () => reducedMotionQuery()?.matches ?? false;
const noReducedMotionOnServer = () => false;

/** A numeral drawn in a tube: lit (fading in, or at rest), or fading out. */
interface Layer {
  key: number;
  char: string;
  /** Mounted by a change, so it fades in (the first render and instant changes do not). */
  enter: boolean;
  fading: boolean;
}

interface TubeState {
  /** The latest character the tube was given. */
  char: string;
  layers: Layer[];
  /** The next layer key. */
  next: number;
}

const restingLayers = (char: string, key: number): Layer[] => (char === ' ' ? [] : [{ key, char, enter: false, fading: false }]);

/** The numeral's wire: an orange stroke with a pale core along it. */
function Numeral({ layer, onTransitionDone }: { layer: Layer; onTransitionDone: (layer: Layer) => void }) {
  const d = GLYPHS[layer.char];
  if (!d) return null;
  return (
    <g
      className={styles.numeral}
      data-enter={layer.enter ? '' : undefined}
      data-fading={layer.fading ? '' : undefined}
      // The end of its own fade-out removes it (a fade-in cut short by the fade-out is cancelled, so it
      // never removes a numeral that has not faded); the end of its fade-in makes it a numeral at rest,
      // which shows directly, with no fade, when a hidden display is shown again.
      onTransitionEnd={layer.fading || layer.enter ? (event) => event.target === event.currentTarget && onTransitionDone(layer) : undefined}
      // A fade-in cut short by hiding the display is cancelled, not ended: it is at rest all the same.
      // (A fade-out that cuts a fade-in short also cancels it; that one must not remove the numeral.)
      onTransitionCancel={layer.enter && !layer.fading ? (event) => event.target === event.currentTarget && onTransitionDone(layer) : undefined}
    >
      <path className={styles.wire} d={d} />
      <path className={styles.core} d={d} />
    </g>
  );
}

/**
 * One tube. When its numeral changes after mount, the old one fades out with the light-off
 * afterglow while the new one fades in with the light-on timing, in place. A change during a fade
 * cross-fades from what the tube shows to the latest numeral; the ones in between are dropped.
 */
function TubeView({ char, dot, separator, animate }: Tube & { animate: boolean }) {
  const [state, setState] = useState<TubeState>({ char, layers: restingLayers(char, 0), next: 1 });

  if (char !== state.char) {
    if (animate) {
      const fading = state.layers.map((layer) => (layer.fading ? layer : { ...layer, fading: true })).slice(-MAX_FADING);
      const lit = char === ' ' ? [] : [{ key: state.next, char, enter: true, fading: false }];
      setState({ char, layers: [...fading, ...lit], next: state.next + 1 });
    } else {
      setState({ char, layers: restingLayers(char, state.next), next: state.next + 1 });
    }
  } else if (!animate && state.layers.some((layer) => layer.fading)) {
    // Motion was turned off mid-fade: drop what was fading out at once.
    setState({ ...state, layers: state.layers.filter((layer) => !layer.fading) });
  }

  const onTransitionDone = useCallback(
    ({ key, fading }: Layer) =>
      setState((s) => ({
        ...s,
        layers: fading ? s.layers.filter((layer) => layer.key !== key) : s.layers.map((layer) => (layer.key === key ? { ...layer, enter: false } : layer)),
      })),
    [],
  );

  const lit = char !== ' ' || dot;
  return (
    <span className={styles.tube} data-lit={lit ? '' : undefined} data-separator={separator}>
      <span className={styles.envelope}>
        <span className={styles.mesh} />
        <svg className={styles.glyphs} viewBox="0 0 18 32" focusable="false">
          <g transform="translate(2.4 4.8)">
            {state.layers.map((layer) => (
              <Numeral key={layer.key} layer={layer} onTransitionDone={onTransitionDone} />
            ))}
          </g>
        </svg>
        <span className={styles.dot} data-lit={dot ? '' : undefined} />
      </span>
      <span className={styles.socket} />
      {separator && (
        <span className={styles.separator}>
          <span className={styles.light} />
          <span className={styles.light} />
        </span>
      )}
    </span>
  );
}

/**
 * The text a polite live region holds: the spoken value once it has been steady for a second, at
 * most once every five seconds, and empty again two seconds after each announcement. The same
 * policy as FlipClock (flip-clock spec, *Accessibility*), whose hook is private to it.
 */
function useAnnouncement(spoken: string, enabled: boolean): string {
  const [said, setSaid] = useState('');
  // Turned off: forget what was said, so the region comes back empty if it is turned on again.
  const [wasEnabled, setWasEnabled] = useState(enabled);
  if (enabled !== wasEnabled) {
    setWasEnabled(enabled);
    if (!enabled) setSaid('');
  }
  const timers = useRef<{ say?: ReturnType<typeof setTimeout>; clear?: ReturnType<typeof setTimeout> }>({});
  // What the user last heard (or found on the page at mount), when, and since when a newer value waits.
  const heard = useRef({ text: spoken, at: -Infinity, waitingSince: null as number | null });

  useEffect(() => {
    const h = heard.current;
    if (!enabled) {
      clearTimeout(timers.current.say);
      clearTimeout(timers.current.clear);
      h.text = spoken;
      h.waitingSince = null;
      return;
    }
    if (spoken === h.text && h.waitingSince === null) return;
    const now = Date.now();
    h.waitingSince ??= now;
    // Steady for a second, or waiting five seconds for a value that keeps changing; never sooner
    // than five seconds after the previous announcement.
    const due = Math.max(Math.min(now + SETTLE, h.waitingSince + SPACING), h.at + SPACING);
    clearTimeout(timers.current.say);
    timers.current.say = setTimeout(() => {
      h.waitingSince = null;
      // Back to what the user last heard: nothing new to say.
      if (spoken === h.text) return;
      h.text = spoken;
      h.at = Date.now();
      setSaid(spoken);
      clearTimeout(timers.current.clear);
      timers.current.clear = setTimeout(() => setSaid(''), CLEAR);
    }, due - now);
  }, [spoken, enabled]);

  useEffect(() => {
    const t = timers.current;
    return () => {
      clearTimeout(t.say);
      clearTimeout(t.clear);
    };
  }, []);

  return enabled ? said : '';
}

interface TubeDigitsOwnProps extends Omit<ComponentProps<'div'>, 'className' | 'children' | 'role' | 'aria-label' | 'aria-labelledby' | 'aria-live'> {
  /**
   * The characters to show, already formatted (`"0042"`, `"07:59"`, `"98.6"`, `"-12"`). Digits, `-`
   * and space (an unlit tube) each take a tube; `.` lights the decimal dot of the tube before it and
   * `:` puts a separator between groups. Keep the length fixed (`"0042"`, not `"42"`) so the display
   * does not change size. Any other character shows as an unlit tube.
   */
  value: string;
  /**
   * The text read instead of the characters when they alone are unclear ("98.6 megahertz").
   * Without it, the value as drawn is read.
   */
  valueText?: string | undefined;
  /**
   * `off` (default): changes are never announced; the current value is read when reached, so a
   * clock never speaks on its own. `polite`: for counters whose changes matter (a score), a change
   * is announced once it has been steady for a second, at most once every five seconds.
   */
  announce?: TubeDigitsAnnounce;
  /**
   * Numerals cross-fade when they change (default). With `false` they change at once, as under
   * reduced motion. A consumer that updates the value by itself for more than five seconds (a
   * clock with seconds) MUST let users pause or hide it (WCAG 2.2.2).
   */
  fade?: boolean;
  /** `group` (default), or `timer` for elapsed or remaining time (a countdown). */
  role?: TubeDigitsRole;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** A display is named by `label` or `aria-labelledby` (usually the card's title). */
type TubeDigitsName =
  | {
      /** The accessible name (`aria-label`), when no visible title names the display. */
      label: string;
      'aria-labelledby'?: string;
    }
  | { label?: string | undefined; 'aria-labelledby': string };

export type TubeDigitsProps = TubeDigitsOwnProps & TubeDigitsName;

/**
 * Glowing numerals in clear glass tubes, one tube per digit, standing in a dark well inside an ink
 * bezel: for a counter, a score, a frequency or a time that is the centrepiece of a module. It only
 * displays: the consumer formats the value and changes it. Sized from its font size.
 */
export function TubeDigits({ value, valueText, announce = 'off', fade = true, role = 'group', label, className, ...props }: TubeDigitsProps) {
  const { tubes, text, invalid } = useMemo(() => parse(value), [value]);

  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, noReducedMotionOnServer);
  const animate = fade && !reducedMotion;

  // The tubes, which the flash guard measures at their rendered size; it returns the picture to draw.
  const row = useRef<HTMLSpanElement>(null);
  const shown = useFlashGuard(pictureOf(tubes), row);

  const spoken = valueText ?? text;
  const said = useAnnouncement(spoken, announce === 'polite');

  // Once per new set of unsupported characters, not on every tick of a counter that keeps them.
  useEffect(() => {
    if (invalid && process.env.NODE_ENV !== 'production') {
      console.warn(
        `fader-ui TubeDigits: "${invalid}" cannot be shown; use digits, "-", space, ":" and a "." after a tube. Shown as unlit tubes.`,
      );
    }
  }, [invalid]);

  return (
    <div {...props} role={role} aria-label={label} className={className ? `${styles.root} ${className}` : styles.root}>
      <span className={styles.text}>{spoken}</span>
      {announce === 'polite' && (
        <span className={styles.text} aria-live="polite" aria-atomic="true">
          {said}
        </span>
      )}
      <span className={styles.bezel} aria-hidden="true">
        <span className={styles.well}>
          {/* Numerals run left to right in any direction. */}
          <span ref={row} className={styles.row} dir="ltr">
            {Array.from(shown, (code, i) => {
              const tube = tubeOf(code);
              return (
                // A new tube count is a new layout: every tube mounts again, without a fade.
                <TubeView key={`${shown.length}-${i}`} {...tube} animate={animate} />
              );
            })}
          </span>
        </span>
      </span>
    </div>
  );
}
