import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

/** The window the WCAG three-flashes rule counts in, in ms. */
const WINDOW = 1000;
/** The shortest time between two shown changes while the guard holds: at most three changes a second. */
const STEP = WINDOW / 3;
/** The WCAG small-area limit, in CSS px²: a quarter of a 341 × 256 px field (10° of the visual field). */
export const FLASH_AREA_LIMIT = 0.25 * 341 * 256;

// A layout effect shows an allowed change before the browser paints; on the server there is no paint.
const useBeforePaint = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/** The indexes of the cells that differ between two pictures of the same length. */
function changedCells(from: string, to: string): number[] {
  const cells: number[] = [];
  for (let i = 0; i < to.length; i++) if (from[i] !== to[i]) cells.push(i);
  return cells;
}

/**
 * The flash guard shared by the light displays (level-meter spec, *Accessibility*, WCAG 2.3.1).
 *
 * `target` is the picture to show, one character per cell (a cell that changes character turns on,
 * turns off or changes colour). The cells are the children of `cells`, in the same order, and are
 * measured at their rendered size. The hook keeps the union of the cells that changed during the
 * last second, including the change about to be shown. While that union covers more than the WCAG
 * small-area limit, each change is shown no sooner than a third of a second after the previous one,
 * and changes that arrive meanwhile collapse into the latest. Otherwise every change shows at once.
 *
 * It returns the picture to draw. Only the drawing waits: callers keep the value and its text live.
 */
export function useFlashGuard(target: string, cells: RefObject<HTMLElement | null>): string {
  const [shown, setShown] = useState(target);
  const shownRef = useRef(target);
  const latest = useRef(target);
  const history = useRef<{ time: number; cells: number[] }[]>([]);
  const lastShown = useRef(-Infinity);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useBeforePaint(() => {
    latest.current = target;
    // A new cell count is a new layout, not a flash: drop any held change and show it at once.
    if (target.length !== shownRef.current.length) {
      clearTimeout(timer.current);
      timer.current = undefined;
    }
    // A held change is pending: when it fires, it shows the latest picture.
    if (timer.current !== undefined) return;

    const area = (index: number) => {
      const rect = cells.current?.children[index]?.getBoundingClientRect();
      return rect ? rect.width * rect.height : 0;
    };

    const show = () => {
      timer.current = undefined;
      const next = latest.current;
      const previous = shownRef.current;
      if (next === previous) return;
      const now = performance.now();
      // A new layout counts no changed cells, so it is never held.
      const changed = next.length === previous.length ? changedCells(previous, next) : [];
      history.current = history.current.filter((change) => now - change.time < WINDOW);
      const union = new Set(changed);
      for (const change of history.current) for (const cell of change.cells) union.add(cell);
      let total = 0;
      for (const cell of union) total += area(cell);
      const wait = changed.length > 0 && total > FLASH_AREA_LIMIT ? lastShown.current + STEP - now : 0;
      if (wait > 0) {
        timer.current = setTimeout(show, wait);
        return;
      }
      history.current.push({ time: now, cells: changed });
      lastShown.current = now;
      shownRef.current = next;
      setShown(next);
    };

    show();
  }, [target, cells]);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      timer.current = undefined;
    },
    [],
  );

  return shown;
}
