import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LevelMeter } from './LevelMeter';
import styles from './LevelMeter.module.css';

/** The segments of the only bar on the page, bottom (or inline start) first. */
const segments = () => [...document.querySelectorAll<HTMLElement>(`.${styles.segment}`)];
const lit = () => segments().filter((s) => s.hasAttribute('data-lit')).length;

describe('LevelMeter', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  // Invariant: a segment lights once the value reaches the middle of its slice, so the minimum lights
  // none and the maximum all, on any range. Breaks with an off-by-one in the rounding (floor or ceil
  // instead of the slice's middle) or a mapping that ignores `min`; a story shows a few values, not
  // the slice edges, and the screenshot would not tell 5 lit segments from 6 at a glance.
  it('lights the segments whose slice middle the value reaches', () => {
    const { rerender } = render(<LevelMeter value={-60} min={-60} max={0} segments={10} aria-label="Level" />);
    expect(lit()).toBe(0);
    rerender(<LevelMeter value={-33.1} min={-60} max={0} segments={10} aria-label="Level" />);
    expect(lit()).toBe(4);
    rerender(<LevelMeter value={-33} min={-60} max={0} segments={10} aria-label="Level" />);
    expect(lit()).toBe(5);
    rerender(<LevelMeter value={0} min={-60} max={0} segments={10} aria-label="Level" />);
    expect(lit()).toBe(10);
  });

  // Invariant: the zone colour, the wider gap, data-zone and the zone word in the value text agree:
  // a segment takes the zone of its slice's upper end, and the meter's zone is its highest lit
  // segment's. Breaks if data-zone or the zone word is computed from the raw value instead (65, under
  // the warning threshold of 66, lights the amber segment of the 60–70 slice, so the text must say
  // "high"), or if a segment's zone uses its slice's lower end; no story reads aria-valuetext or data-zone.
  it('keeps the zone colour, the gap, data-zone and the value text in step', () => {
    render(<LevelMeter value={65} warning={66} danger={85} segments={10} aria-label="Level" />);
    const zones = segments().map((s) => s.dataset.zone);
    // Slices of 10: the threshold 66 lies in the 7th (60–70), which is amber as a whole; 85 in the 9th.
    expect(zones).toEqual(['safe', 'safe', 'safe', 'safe', 'safe', 'safe', 'warning', 'warning', 'danger', 'danger']);
    expect(segments().map((s) => s.hasAttribute('data-boundary'))).toEqual([false, false, false, false, false, false, true, false, true, false]);
    const meter = screen.getByRole('meter', { name: 'Level' });
    // 65 reaches the middle of the 7th slice, so its amber segment lights.
    expect(lit()).toBe(7);
    expect(meter.dataset.zone).toBe('warning');
    expect(meter.getAttribute('aria-valuetext')).toBe('65%, high');
  });

  // Invariant: in the warning and danger zones the value text names the zone in words, replaceable by
  // the consumer, and uses the consumer's text for the value. Breaks if the zone word or formatValue
  // stops reaching Base UI's value text, which only screen readers hear.
  it('says the zone in words after the formatted value', () => {
    const { rerender } = render(<LevelMeter value={-12} min={-60} max={0} warning={-18} danger={-6} formatValue={(v) => `${v} dB`} aria-label="Output" />);
    const meter = screen.getByRole('meter', { name: 'Output' });
    expect(meter.getAttribute('aria-valuetext')).toBe('-12 dB, high');
    expect(meter.dataset.zone).toBe('warning');
    rerender(
      <LevelMeter value={6} min={-60} max={0} warning={-18} danger={-6} formatValue={(v) => `${v} dB`} zoneLabels={{ danger: 'clipping' }} aria-label="Output" />,
    );
    // Clamped to the range, as aria-valuenow is.
    expect(meter.getAttribute('aria-valuetext')).toBe('0 dB, clipping');
    expect(meter.dataset.zone).toBe('danger');
  });

  // Invariant: a peak above the value lights its own segment alone, above unlit ones; a peak at or
  // below the value is ignored. Breaks if the peak fills the bar up to it, or lights a segment inside
  // the bar; only the Peak story shows one case of it.
  it('lights a peak alone above the bar, and ignores one at or below the value', () => {
    const { rerender } = render(<LevelMeter value={30} peak={80} segments={10} aria-label="Level" />);
    expect(segments().map((s) => (s.hasAttribute('data-peak') ? 'P' : s.hasAttribute('data-lit') ? '1' : '0')).join('')).toBe('1110000P00');
    rerender(<LevelMeter value={30} peak={20} segments={10} aria-label="Level" />);
    expect(document.querySelector('[data-peak]')).toBeNull();
    expect(lit()).toBe(3);
  });

  // Invariant: the grille is dark at the minimum and fully lit at the maximum, and lights from the
  // centre with a half-bright edge in between. Breaks if the disc's radius mapping is off (the centre
  // hole half lit at the minimum, or the outer holes never fully lit).
  it('lights the grille from the centre outwards', () => {
    const holes = () => [...document.querySelectorAll<HTMLElement>(`.${styles.hole}`)].map((h) => h.dataset.lit ?? 'off');
    const { rerender } = render(<LevelMeter variant="grille" value={0} aria-label="Voice" />);
    expect(holes().every((h) => h === 'off')).toBe(true);
    rerender(<LevelMeter variant="grille" value={100} aria-label="Voice" />);
    expect(holes().every((h) => h === 'full')).toBe(true);
    rerender(<LevelMeter variant="grille" value={50} aria-label="Voice" />);
    const centre = holes()[(holes().length - 1) / 2];
    expect(centre).toBe('full');
    expect(holes()[0]).toBe('off');
    expect(holes()).toContain('half');
  });

  // Invariant: while the changing cells cover more than the WCAG small-area limit, the display shows
  // at most one change per third of a second and collapses the updates in between into the latest,
  // while aria-valuenow follows every value at once. Breaks if the guard is bypassed, measures the
  // wrong area, or delays the value as well; no screenshot or axe rule can see timing.
  it('holds fast changes of a large display, but never the value', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
    // Render every cell as if the meter were drawn very large: 200 × 40 CSS px per segment.
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 200, height: 40 } as DOMRect);
    const meter = (value: number) => <LevelMeter value={value} segments={10} aria-label="Level" />;
    const { rerender } = render(meter(0));
    rerender(meter(100));
    expect(lit()).toBe(10);
    rerender(meter(0));
    rerender(meter(50));
    expect(lit()).toBe(10);
    expect(screen.getByRole('meter').getAttribute('aria-valuenow')).toBe('50');
    act(() => vi.advanceTimersByTime(340));
    expect(lit()).toBe(5);
  });

  // Invariant: a new segment count is a new layout, shown at once even while a change is held, so
  // the bar never draws blank cells. Breaks if a held change keeps the old, shorter picture until its
  // timer fires.
  it('shows a new segment count at once while a change is held', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 200, height: 40 } as DOMRect);
    const { rerender } = render(<LevelMeter value={0} segments={10} aria-label="Level" />);
    rerender(<LevelMeter value={100} segments={10} aria-label="Level" />);
    rerender(<LevelMeter value={0} segments={10} aria-label="Level" />);
    rerender(<LevelMeter value={50} segments={20} aria-label="Level" />);
    expect(segments()).toHaveLength(20);
    expect(lit()).toBe(10);
  });

  // Invariant: at its real size the meter is far under the small-area limit, so it follows every
  // change at once. Breaks if the guard holds changes whatever their area.
  it('follows fast changes at once when the display is small', () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 18, height: 6 } as DOMRect);
    const meter = (value: number) => <LevelMeter value={value} segments={10} aria-label="Level" />;
    const { rerender } = render(meter(0));
    rerender(meter(100));
    rerender(meter(0));
    rerender(meter(50));
    expect(lit()).toBe(5);
  });

  // Invariant: a decorative meter is hidden from assistive technology as a whole. Breaks if
  // `decorative` stops reaching the root (a nameless meter would then fail axe in every app using it).
  it('hides a decorative meter', () => {
    render(<LevelMeter variant="grille" value={50} decorative />);
    expect(screen.queryByRole('meter')).toBeNull();
  });

  // Invariant: the types demand a name unless the meter is decorative (level-meter spec,
  // *Accessibility*). Breaks if the name union is loosened; checked by `bun run typecheck`.
  it('requires a name in its types', () => {
    // @ts-expect-error a meter needs a label, aria-label, aria-labelledby or decorative
    const nameless = <LevelMeter value={50} />;
    // @ts-expect-error an absent label is no name
    const unlabelled = <LevelMeter value={50} label={undefined} />;
    // @ts-expect-error zones and peaks are for the bar only
    const zonedGrille = <LevelMeter variant="grille" value={50} danger={90} aria-label="Voice" />;
    expect([nameless, unlabelled, zonedGrille]).toHaveLength(3);
  });
});
