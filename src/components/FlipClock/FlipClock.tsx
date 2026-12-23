import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type CSSProperties,
} from 'react';
import styles from './FlipClock.module.css';

export type FlipClockAnnounce = 'off' | 'polite';
export type FlipClockRole = 'group' | 'timer';

// The library build keeps `process.env.NODE_ENV` (Vite library mode) for the consumer's bundler to
// replace, as Base UI's own build does.
declare const process: { env: { NODE_ENV?: string } };

/** Characters that take a flap. */
const TILE_CHARS = /^[0-9 -]$/;
/** Characters that split groups and take no flap. */
const SEPARATORS = { ':': 'colon', '.': 'dot' } as const;
type SeparatorChar = keyof typeof SEPARATORS;
const isSeparator = (char: string): char is SeparatorChar => char in SEPARATORS;

/** A value that changed stays unannounced until it has been the same for this long, in ms. */
const SETTLE = 1000;
/** The shortest time between two announcements, in ms: a value that keeps changing speaks this often at most. */
const SPACING = 5000;
/** How long an announcement stays in the live region before it is emptied, in ms. */
const CLEAR = 2000;
/** How much faster a flip runs when a newer character is waiting behind it. */
const HURRY = 4;

// A layout effect runs before the browser paints; on the server there is no paint.
const useBeforePaint = typeof document === 'undefined' ? useEffect : useLayoutEffect;

type Item = { kind: 'group'; tiles: { char: string; index: number }[] } | { kind: 'separator'; char: SeparatorChar };

interface Parsed {
  items: Item[];
  /** One character per tile, left to right. */
  tiles: string;
  /** The value as drawn: unsupported characters become spaces. */
  text: string;
  /** Unsupported characters, for the development warning. */
  invalid: string;
}

/** Splits the value into groups of tiles and separators. Any other character is a blank tile. */
function parse(value: string): Parsed {
  const items: Item[] = [];
  let tiles = '';
  let text = '';
  let invalid = '';
  let group: { char: string; index: number }[] | null = null;
  for (const char of value) {
    if (isSeparator(char)) {
      group = null;
      items.push({ kind: 'separator', char });
      text += char;
      continue;
    }
    const drawn = TILE_CHARS.test(char) ? char : ' ';
    if (drawn !== char) invalid += char;
    if (!group) {
      group = [];
      items.push({ kind: 'group', tiles: group });
    }
    group.push({ char: drawn, index: tiles.length });
    tiles += drawn;
    text += drawn;
  }
  return { items, tiles, text, invalid };
}

/**
 * The stagger rank of each tile for a change from `from` to `to`: the rightmost changed tile starts
 * first (0), the next changed tile to its left one step later, and so on. A new tile count is a
 * new layout, which does not flip.
 */
function staggerOrders(from: string, to: string): number[] {
  const orders = Array.from({ length: to.length }, () => 0);
  if (from.length !== to.length) return orders;
  let rank = 0;
  for (let i = to.length - 1; i >= 0; i--) if (from[i] !== to[i]) orders[i] = rank++;
  return orders;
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

/** Animations running on an element and its parts (none where Web Animations is missing). */
const animationsOf = (element: Element | null): Animation[] =>
  typeof element?.getAnimations === 'function' ? element.getAnimations({ subtree: true }) : [];

interface TileState {
  /** The latest character the tile was given. */
  target: string;
  /** The character the tile is turning to, or showing at rest. */
  shown: string;
  /** The character the tile is turning away from, while a flip runs. */
  from: string | null;
  /** The flip's stagger rank (see `staggerOrders`). */
  order: number;
  /** Counts flips, so each one remounts its flaps and restarts their animations. */
  flip: number;
}

/** One printed half of a flap: the upper or lower half of a character, cut at the hinge. */
function Half({ half, char, flap = false }: { half: 'top' | 'bottom'; char: string; flap?: boolean }) {
  return (
    <span className={flap ? `${styles.half} ${styles.flap}` : styles.half} data-half={half}>
      {/* A centred minus that matches the digits, for the consumer's hyphen-minus. */}
      <span className={styles.glyph}>{char === '-' ? '−' : char}</span>
    </span>
  );
}

/**
 * A flap tile. When its character changes it flips once, straight to the new character: the upper
 * half of the old one falls, then the lower half of the new one lands. A change that arrives during
 * a flip hurries it, then the tile flips once to the latest character (the ones between are dropped).
 */
function Tile({ char, order, animate }: { char: string; order: number; animate: boolean }) {
  const [state, setState] = useState<TileState>({ target: char, shown: char, from: null, order: 0, flip: 0 });
  const tile = useRef<HTMLSpanElement>(null);
  const animating = useRef(animate);

  if (char !== state.target) {
    if (state.from === null) {
      const flips = animate && char !== state.shown;
      setState({ target: char, shown: char, from: flips ? state.shown : null, order, flip: state.flip + (flips ? 1 : 0) });
    } else {
      // Mid-flip: the effect below hurries this flip, and its end flips to the latest character.
      setState({ ...state, target: char });
    }
  }

  useBeforePaint(() => {
    animating.current = animate;
  });

  const flipping = state.from !== null;
  const waiting = flipping && state.target !== state.shown;

  // A flip ends when every animation of its flaps has finished; then the tile rests, or flips again
  // to a character that arrived meanwhile.
  useBeforePaint(() => {
    if (!flipping) return;
    let current = true;
    const end = () => {
      if (!current) return;
      setState((s) => {
        if (s.flip !== state.flip) return s;
        if (s.target !== s.shown && animating.current) return { ...s, from: s.shown, shown: s.target, order: 0, flip: s.flip + 1 };
        return { ...s, shown: s.target, from: null };
      });
    };
    Promise.all(animationsOf(tile.current).map((a) => a.finished)).then(end, end);
    return () => {
      current = false;
    };
  }, [flipping, state.flip]);

  // A newer character is waiting, or flipping was turned off: finish the running flip quickly, or at once.
  useBeforePaint(() => {
    if (!flipping) return;
    for (const animation of animationsOf(tile.current)) {
      if (!animate) animation.finish();
      else if (waiting) animation.updatePlaybackRate(HURRY);
    }
  }, [flipping, waiting, animate, state.flip]);

  return (
    <span ref={tile} className={styles.tile} style={{ '--_order': state.order } as CSSProperties}>
      <Half half="top" char={state.shown} />
      <Half half="bottom" char={state.from ?? state.shown} />
      {state.from !== null && <Half key={`top-${state.flip}`} half="top" char={state.from} flap />}
      {state.from !== null && <Half key={`bottom-${state.flip}`} half="bottom" char={state.shown} flap />}
    </span>
  );
}

/**
 * The text a polite live region holds: the spoken value once it has been steady for a second, at
 * most once every five seconds, and empty again two seconds after each announcement.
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

interface FlipClockOwnProps extends Omit<ComponentProps<'div'>, 'className' | 'children' | 'role' | 'aria-label' | 'aria-labelledby' | 'aria-live'> {
  /**
   * The characters to show, already formatted (`"07:59"`, `"0042"`, `"-3"`). Digits, `-` and space
   * each take a flap; `:` and `.` separate groups. Keep the length fixed (`"0042"`, not `"42"`) so
   * the display does not change size. Any other character shows as a blank flap.
   */
  value: string;
  /**
   * The text read instead of the characters when they alone are unclear ("42 tasks done").
   * Without it, the value as drawn is read.
   */
  valueText?: string | undefined;
  /**
   * `off` (default): changes are never announced; the current value is read when reached, so a
   * clock never speaks on its own. `polite`: for counters whose changes matter (a score), a change
   * is announced once it has been steady for a second, at most once every five seconds.
   */
  announce?: FlipClockAnnounce;
  /**
   * Flaps turn when a character changes (default). With `false` they change at once, as under
   * reduced motion. A consumer that updates the value by itself for more than five seconds (a
   * clock with seconds) MUST let users pause or hide it, or turn flipping off (WCAG 2.2.2).
   */
  flip?: boolean;
  /** `group` (default), or `timer` for elapsed or remaining time (a countdown). */
  role?: FlipClockRole;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** A display is named by `label` or `aria-labelledby` (usually the card's title). */
type FlipClockName =
  | {
      /** The accessible name (`aria-label`), when no visible title names the display. */
      label: string;
      'aria-labelledby'?: string;
    }
  | { label?: string | undefined; 'aria-labelledby': string };

export type FlipClockProps = FlipClockOwnProps & FlipClockName;

/**
 * A split-flap display for a short numeric readout (a time of day, a countdown, a score or a
 * counter): ink flaps with cream digits in a dark bezel, turning when a digit changes. It only
 * displays: the consumer formats the value and changes it. Sized from its font size.
 */
export function FlipClock({ value, valueText, announce = 'off', flip = true, role = 'group', label, className, ...props }: FlipClockProps) {
  const { items, tiles, text, invalid } = useMemo(() => parse(value), [value]);

  // The stagger of the latest change, kept until the next one (state derived from the previous value).
  const [change, setChange] = useState({ tiles, orders: staggerOrders(tiles, tiles) });
  if (change.tiles !== tiles) setChange({ tiles, orders: staggerOrders(change.tiles, tiles) });

  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, noReducedMotionOnServer);
  const animate = flip && !reducedMotion;

  const spoken = valueText ?? text;
  const said = useAnnouncement(spoken, announce === 'polite');

  // Once per new set of unsupported characters, not on every tick of a clock that keeps them.
  useEffect(() => {
    if (invalid && process.env.NODE_ENV !== 'production') {
      console.warn(`fader-ui FlipClock: "${invalid}" cannot be shown; use digits, "-", space, ":" and ".". Shown as blank flaps.`);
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
        {/* Numerals run left to right in any direction. */}
        <span className={styles.well} dir="ltr">
          {items.map((item, i) =>
            item.kind === 'separator' ? (
              <span key={`s${i}`} className={styles.separator} data-kind={SEPARATORS[item.char]}>
                <span className={styles.light} />
                {item.char === ':' && <span className={styles.light} />}
              </span>
            ) : (
              <span key={`g${i}`} className={styles.group}>
                {item.tiles.map(({ char, index }) => (
                  // A new tile count is a new layout: every tile mounts again, without a flip.
                  <Tile key={`${tiles.length}-${index}`} char={char} order={change.orders[index] ?? 0} animate={animate} />
                ))}
              </span>
            ),
          )}
        </span>
      </span>
    </div>
  );
}
