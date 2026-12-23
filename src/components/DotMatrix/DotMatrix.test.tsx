import { DirectionProvider } from '@base-ui/react/direction-provider';
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DotMatrix } from './DotMatrix';
import styles from './DotMatrix.module.css';

/** The drawn picture, one string per row: `.` unlit, else the first letter of the pixel's colour. */
function picture(columns: number): string[] {
  const codes = [...document.querySelectorAll<HTMLElement>(`.${styles.pixel}`)].map((pixel) => pixel.dataset.lit?.[0] ?? '.');
  const rows: string[] = [];
  for (let i = 0; i < codes.length; i += columns) rows.push(codes.slice(i, i + columns).join(''));
  return rows;
}

/** The columns holding at least one lit pixel, first and last. */
function litSpan(columns: number): [number, number] {
  const rows = picture(columns);
  const lit = Array.from({ length: columns }, (_, c) => rows.some((row) => row[c] !== '.'));
  return [lit.indexOf(true), lit.lastIndexOf(true)];
}

const root = () => document.querySelector<HTMLElement>(`.${styles.root}`) as HTMLElement;

const square = (code: string) => Array.from({ length: 4 }, () => code.repeat(4));

/**
 * Advances fake time in small slices, each in its own act(), so the timer each frame schedules after
 * it renders is in place before time moves on.
 */
function wait(ms: number, slice = 10) {
  for (let left = ms; left > 0; left -= slice) act(() => vi.advanceTimersByTime(Math.min(slice, left)));
}

function mockReducedMotion(matches: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({ matches, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
}

describe('DotMatrix', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  // Invariant: screen readers get the whole text once, in place, whatever the pixels show (clipped or
  // mid-scroll), and never the pixels. Breaks if the hidden text follows the visible glyphs (the
  // clipped "Now playi…" or each scroll step), or if the pixel grid loses aria-hidden; axe in the
  // stories passes either way.
  it('exposes the full text once and hides the pixels', () => {
    vi.useFakeTimers();
    const sentence = 'Now playing: side B, track 4';
    render(<DotMatrix text={sentence} scroll />);
    expect(screen.getByText(sentence)).toBeTruthy();
    wait(1000);
    expect(screen.getByText(sentence)).toBeTruthy();
    expect(document.querySelector(`.${styles.bezel}`)?.getAttribute('aria-hidden')).toBe('true');
  });

  // Invariant: frames advance by their own durations, play once and stop on the last frame, with
  // data-playing true while advancing and data-ended once there. Breaks with an off-by-one at the
  // end (stopping one frame early, or wrapping without `loop`) or a frame's duration ignored; the
  // visual tests run under reduced motion and only ever see the final frame.
  it('plays frames once at their durations and stops on the last', () => {
    vi.useFakeTimers();
    render(
      <DotMatrix columns={4} rows={4} frames={[{ bitmap: square('y'), duration: 500 }, square('o'), square('l')]} frameDuration={100} aria-label="Colours" />,
    );
    expect(picture(4)[0]).toBe('yyyy');
    expect(root().dataset.playing).toBe('true');
    wait(499);
    expect(picture(4)[0]).toBe('yyyy');
    wait(1);
    expect(picture(4)[0]).toBe('oooo');
    wait(100);
    expect(picture(4)[0]).toBe('llll');
    expect(root().dataset.playing).toBe('false');
    expect(root().hasAttribute('data-ended')).toBe(true);
    wait(1000);
    expect(picture(4)[0]).toBe('llll');
  });

  // Invariant: `playing={false}` holds the current frame and `true` resumes from it; `loop` goes
  // back to the first frame and never ends. Breaks if pausing resets the position or a loop stops.
  it('pauses, resumes and loops', () => {
    vi.useFakeTimers();
    const frames = [square('y'), square('o')];
    const { rerender } = render(<DotMatrix columns={4} rows={4} frames={frames} frameDuration={100} loop aria-label="Colours" />);
    wait(100);
    expect(picture(4)[0]).toBe('oooo');
    rerender(<DotMatrix columns={4} rows={4} frames={frames} frameDuration={100} loop playing={false} aria-label="Colours" />);
    wait(500);
    expect(picture(4)[0]).toBe('oooo');
    expect(root().dataset.playing).toBe('false');
    rerender(<DotMatrix columns={4} rows={4} frames={frames} frameDuration={100} loop aria-label="Colours" />);
    wait(100);
    expect(picture(4)[0]).toBe('yyyy');
    expect(root().hasAttribute('data-ended')).toBe(false);
  });

  // Invariant: scrolling text enters at the inline end, moves one column per step towards the inline
  // start (mirrored right to left, glyphs unmirrored), and ends at its start position. Breaks with a
  // swapped direction, a step of more than one column, or a final frame that is not the start
  // position; the stories show pinned steps, not the movement between them.
  it('scrolls one column per step from the inline end and stops at the start', () => {
    vi.useFakeTimers();
    const text = 'Scrolling text';
    const { unmount } = render(<DotMatrix columns={20} text={text} scroll />);
    expect(litSpan(20)[1]).toBe(19);
    const first = litSpan(20)[0];
    wait(70);
    expect(litSpan(20)[0]).toBe(first - 1);
    // 20 columns + 83 for the text: about seven seconds at 15 columns a second, one step per slice.
    wait(8000, 70);
    expect(root().hasAttribute('data-ended')).toBe(true);
    expect(litSpan(20)[0]).toBe(0);
    unmount();

    render(
      <DirectionProvider direction="rtl">
        <DotMatrix columns={20} text={text} scroll />
      </DirectionProvider>,
    );
    const [start, end] = litSpan(20);
    expect(start).toBe(0);
    wait(70);
    expect(litSpan(20)[1]).toBe(end + 1);
  });

  // Invariant: under reduced motion the screen shows the final frame at once and stays still, with
  // data-playing false and data-ended, even when told to play. Breaks if `playing` wins over the
  // preference, or if a timer still steps the frames.
  it('shows the final frame and stays still under reduced motion', () => {
    vi.useFakeTimers();
    mockReducedMotion(true);
    render(<DotMatrix columns={4} rows={4} frames={[square('y'), square('o'), square('l')]} loop playing aria-label="Colours" />);
    expect(picture(4)[0]).toBe('llll');
    expect(root().dataset.playing).toBe('false');
    expect(root().hasAttribute('data-ended')).toBe(true);
    wait(1000);
    expect(picture(4)[0]).toBe('llll');
  });

  // Invariant: on a screen large enough to flash (WCAG 2.3.1), frames that swap the whole picture
  // show at most three times a second, whatever their duration. Breaks if the screen draws its
  // frames directly instead of through the flash guard.
  it('holds fast full-screen changes on a large screen', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
    // Render every pixel as if the screen were drawn very large: 60 × 60 CSS px per pixel.
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 60, height: 60 } as DOMRect);
    const frames = [square('y'), square('.'), square('y'), square('.'), square('y')];
    render(<DotMatrix columns={4} rows={4} frames={frames} frameDuration={50} aria-label="Flashing" />);
    expect(picture(4)[0]).toBe('yyyy');
    wait(50);
    expect(picture(4)[0]).toBe('....');
    // The frames keep coming every 50 ms; the next change shows a third of a second after the first,
    // as the latest frame.
    wait(320);
    expect(picture(4)[0]).toBe('....');
    wait(20);
    expect(picture(4)[0]).toBe('yyyy');
  });

  // Invariant: a bitmap character that is not a pixel code (a space, which editors trim, or a typo)
  // is drawn unlit and warned about once per content in development, however often a looping
  // animation shows it. Breaks if spaces are accepted as unlit pixels silently, if an unknown
  // character lights, or if the warning comes from the frame being drawn (once per loop).
  it('draws unknown bitmap characters unlit and warns once', () => {
    vi.useFakeTimers();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(<DotMatrix columns={3} rows={1} frames={[['yyy'], ['y x']]} frameDuration={100} loop decorative />);
    wait(100);
    expect(picture(3)).toEqual(['y..']);
    wait(1000);
    expect(warn).toHaveBeenCalledOnce();
    expect(String(warn.mock.calls[0]?.[0])).toContain('" x"');
  });

  // Invariant: pixel art is an image named by its consumer, or explicitly decorative. Breaks if the
  // types stop requiring a name or `decorative` for bitmap content (checked by tsc), or if the name
  // stops reaching the root.
  it('names pixel art as an image', () => {
    // @ts-expect-error: a bitmap needs aria-label, aria-labelledby or decorative.
    const unnamed = <DotMatrix bitmap={['y']} />;
    expect(unnamed).toBeTruthy();
    render(<DotMatrix columns={16} rows={12} bitmap={['yy']} aria-label="Smiling face" />);
    expect(screen.getByRole('img', { name: 'Smiling face' })).toBeTruthy();
  });
});
