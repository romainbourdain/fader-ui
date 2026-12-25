import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GLYPHS } from './glyphs';
import { TubeDigits } from './TubeDigits';
import styles from './TubeDigits.module.css';

const tubes = () => [...document.querySelectorAll<HTMLElement>(`.${styles.tube}`)];
/** The numeral a tube shows at full light (the layer not fading out), or a space when it shows none. */
const litChar = (tube: Element) => {
  const d = tube.querySelector(`.${styles.numeral}:not([data-fading]) .${styles.wire}`)?.getAttribute('d');
  return Object.keys(GLYPHS).find((char) => GLYPHS[char] === d) ?? ' ';
};
/** Each tube's lit numeral, with `.` when its decimal dot is lit. */
const drawn = () => tubes().map((tube) => litChar(tube) + (tube.querySelector(`.${styles.dot}[data-lit]`) ? '.' : '')).join('|');
const fading = (tube: Element) => tube.querySelectorAll(`.${styles.numeral}[data-fading]`);
const entering = () => document.querySelectorAll(`.${styles.numeral}[data-enter]`);
const liveRegion = () => document.querySelector('[aria-live]');

describe('TubeDigits', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  // Invariant: digits, "-" and space take a tube each; "." lights the dot of the tube before it (an
  // unlit one included) and ":" puts one separator between groups, neither taking a tube; a "." that
  // cannot attach and any other character become an unlit tube that the text alternative reads as a
  // space, with one development warning per set of unsupported characters. Breaks if "." takes a tube
  // ("98.6" reads as four numerals), a second "." is merged, an unsupported character is dropped (the
  // layout shifts) or the warning follows every tick; no story renders these edge cases.
  it('lays out tubes, dots and separators from the value, and reads it as drawn', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { rerender } = render(<TubeDigits value=" .5:1..2a" label="Reading" />);
    rerender(<TubeDigits value=" .5:1..2a" label="Reading" />);
    expect(drawn()).toBe(' .|5|1.| |2| ');
    expect(document.querySelectorAll(`.${styles.separator}`)).toHaveLength(1);
    expect(tubes()[2]).toHaveAttribute('data-separator', 'before');
    expect(screen.getByRole('group', { name: 'Reading' })).toHaveTextContent(/^\.5:1\. 2$/);
    expect(console.warn).toHaveBeenCalledOnce();
  });

  // Invariant: the drawing is hidden from assistive technology and the value is exposed once, as text
  // that is not live, or as `valueText`; `role="timer"` replaces the group. Breaks if the tubes lose
  // aria-hidden (the value is read twice, digit by digit) or the text becomes live; axe accepts both.
  it('exposes the value once as plain text, and hides the drawing', () => {
    const { rerender } = render(<TubeDigits value="98.6" label="Frequency" />);
    const group = screen.getByRole('group', { name: 'Frequency' });
    expect(group.querySelector(`.${styles.bezel}`)).toHaveAttribute('aria-hidden', 'true');
    const text = group.querySelector(`:scope > .${styles.text}`);
    expect(text).toHaveTextContent(/^98\.6$/);
    expect(group.querySelectorAll(':scope > :not([aria-hidden])')).toHaveLength(1);
    expect(liveRegion()).toBeNull();
    rerender(<TubeDigits value="98.6" valueText="98.6 megahertz" role="timer" label="Frequency" />);
    expect(screen.getByRole('timer', { name: 'Frequency' })).toContainElement(text as HTMLElement);
    expect(text).toHaveTextContent(/^98\.6 megahertz$/);
  });

  // Invariant: only tubes whose numeral changed cross-fade: the old numeral stays drawn, fading out,
  // while the new one fades in, and the old one is removed once its fade ends; a numeral that has
  // faded in is at rest, so it does not fade in again when a hidden display is shown. The first render
  // fades nothing in. Breaks if every tube fades on any change, the old numeral is removed at once (the
  // tube goes dark between digits), fading layers are never removed, or the fade-in marker stays (it
  // replays on every display:none toggle); visual tests run under reduced motion and never see a fade.
  it('cross-fades only the tubes that changed, then drops the old numeral', () => {
    const { rerender } = render(<TubeDigits value="0199" label="Count" />);
    expect(entering()).toHaveLength(0);
    rerender(<TubeDigits value="0200" label="Count" />);
    expect(tubes().map((tube) => fading(tube).length)).toEqual([0, 1, 1, 1]);
    expect(entering()).toHaveLength(3);
    expect(drawn()).toBe('0|2|0|0');
    for (const layer of document.querySelectorAll(`.${styles.numeral}[data-fading]`)) fireEvent.transitionEnd(layer);
    expect(document.querySelectorAll(`.${styles.numeral}[data-fading]`)).toHaveLength(0);
    expect(document.querySelectorAll(`.${styles.numeral}`)).toHaveLength(4);
    for (const layer of entering()) fireEvent.transitionEnd(layer);
    expect(entering()).toHaveLength(0);
    expect(document.querySelectorAll(`.${styles.numeral}`)).toHaveLength(4);
  });

  // Invariant: a change during a fade cross-fades from what the tube shows to the latest numeral: the
  // numerals in between are dropped, never queued, and at most a few old numerals fade at once. Breaks
  // if each value is shown in turn after the fade, or a fast counter piles up a layer per update.
  it('goes straight to the latest numeral when changed mid-fade, keeping few layers', () => {
    const { rerender } = render(<TubeDigits value="1" label="Count" />);
    for (const value of ['2', '3', '4', '5', '6']) rerender(<TubeDigits value={value} label="Count" />);
    const [tube] = tubes();
    expect(litChar(tube as Element)).toBe('6');
    expect(fading(tube as Element).length).toBeLessThanOrEqual(2);
    for (const layer of fading(tube as Element)) fireEvent.transitionEnd(layer);
    expect(tube?.querySelectorAll(`.${styles.numeral}`)).toHaveLength(1);
    expect(drawn()).toBe('6');
  });

  // Invariant: a change of length, `fade={false}` and reduced motion show the new value at once, with
  // nothing fading. Breaks if the reduced-motion query is ignored (the CSS removes the transition, but
  // the old numeral would stay drawn over the new one until a transitionend that never fires).
  it('changes numerals at once on a new length, with fading off and under reduced motion', () => {
    const { rerender, unmount } = render(<TubeDigits value="09" label="Count" />);
    rerender(<TubeDigits value="010" label="Count" />);
    expect(document.querySelectorAll(`.${styles.numeral}[data-fading], .${styles.numeral}[data-enter]`)).toHaveLength(0);
    rerender(<TubeDigits value="011" label="Count" fade={false} />);
    expect(document.querySelectorAll(`.${styles.numeral}[data-fading], .${styles.numeral}[data-enter]`)).toHaveLength(0);
    expect(drawn()).toBe('0|1|1');
    unmount();

    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduce'), addEventListener() {}, removeEventListener() {} }));
    const reduced = render(<TubeDigits value="1" label="Count" />);
    reduced.rerender(<TubeDigits value="2" label="Count" />);
    expect(document.querySelectorAll(`.${styles.numeral}`)).toHaveLength(1);
    expect(drawn()).toBe('2');
  });

  // Invariant: on a large display updated fast, the drawing is held to about three changes a second
  // (the shared flash guard, WCAG 2.3.1), separators included, while the text alternative stays current.
  // Breaks if the tubes are drawn from the value directly instead of through the guard, or the
  // separators are (a moved ":" would show beside the held numerals).
  it('holds fast changes on a large display, keeping the text current', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
    // Every tube as if drawn huge: 200 × 300 CSS px each.
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 200, height: 300 } as DOMRect);
    const { rerender } = render(<TubeDigits value="00" label="Stopwatch" fade={false} />);
    rerender(<TubeDigits value="11" label="Stopwatch" fade={false} />);
    expect(drawn()).toBe('1|1');
    rerender(<TubeDigits value="2:2" label="Stopwatch" fade={false} />);
    expect(drawn()).toBe('1|1');
    expect(document.querySelectorAll(`.${styles.separator}`)).toHaveLength(0);
    expect(screen.getByRole('group', { name: 'Stopwatch' })).toHaveTextContent(/^2:2$/);
    act(() => vi.advanceTimersByTime(400));
    expect(drawn()).toBe('2|2');
    expect(tubes()[1]).toHaveAttribute('data-separator', 'before');
  });

  // Invariant: with `announce="polite"`, the live region exists empty from the first render, says a
  // value once it has been steady for a second, at most once every five seconds with the latest value,
  // and is emptied after it has spoken; the initial value is never announced. Breaks if every change is
  // written at once (a running counter would speak on every step) or the region keeps its text.
  it('announces politely: a second after the value settles, at most every five seconds', () => {
    vi.useFakeTimers();
    const { rerender } = render(<TubeDigits value="10" announce="polite" label="Score" />);
    const region = liveRegion();
    expect(region).toHaveAttribute('aria-live', 'polite');
    expect(region).toBeEmptyDOMElement();

    rerender(<TubeDigits value="11" announce="polite" label="Score" />);
    act(() => vi.advanceTimersByTime(900));
    expect(region).toBeEmptyDOMElement();
    act(() => vi.advanceTimersByTime(100));
    expect(region).toHaveTextContent('11');
    act(() => vi.advanceTimersByTime(2000));
    expect(region).toBeEmptyDOMElement();

    // A counter that keeps changing every half second never settles: it is said five seconds after
    // its first unannounced change, with its latest value.
    for (let v = 12; v <= 21; v++) {
      expect(region).toBeEmptyDOMElement();
      rerender(<TubeDigits value={String(v)} announce="polite" label="Score" />);
      act(() => vi.advanceTimersByTime(500));
    }
    expect(region).toHaveTextContent(/^21$/);
  });
});
