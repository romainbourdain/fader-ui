import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Gauge } from './Gauge';
import styles from './Gauge.module.css';

/** The needle's angle in degrees, clockwise from the top, as the component sets it. */
const angle = () => Number.parseFloat(document.querySelector<HTMLElement>(`.${styles.needle}`)?.style.getPropertyValue('--_angle') ?? 'NaN');
const numbers = () => [...document.querySelectorAll<HTMLElement>(`.${styles.number}`)].map((n) => n.textContent);
const bands = () => [...document.querySelectorAll<SVGElement>(`.${styles.band}`)].map((b) => b.dataset.zone);
const lit = () => document.querySelector('[data-lit]') !== null;
const valueText = () => screen.getByRole('meter').getAttribute('aria-valuetext');

describe('Gauge', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  // Invariant: the needle maps the range linearly onto the 270° arc, clockwise is more, from -135° at
  // `min` to 135° at `max`, and a value outside the range rests on the end tick. Breaks with a mapping
  // that ignores `min`, a flipped sign, or a missing clamp; a screenshot shows a few angles, not that
  // -20 on a -20–40 range is the start, nor that the needle never passes the stop.
  it('turns the needle clockwise across the arc, clamped to the ends', () => {
    const gauge = (value: number) => <Gauge value={value} min={-20} max={40} aria-label="Outside" />;
    const { rerender } = render(gauge(-20));
    expect(angle()).toBe(-135);
    rerender(gauge(10));
    expect(angle()).toBeCloseTo(0);
    rerender(gauge(25));
    expect(angle()).toBeCloseTo(67.5);
    rerender(gauge(90));
    expect(angle()).toBe(135);
    rerender(gauge(-90));
    expect(angle()).toBe(-135);
  });

  // Invariant: the value text is the formatted value and unit, never Base UI's percentage, then the zone
  // and peak in words; a value equal to a threshold is in that zone. Breaks if the default percentage
  // leaks through (a 0–150 °C gauge at 90 read as "60%"), if the boundary uses `>` instead of `>=`, or
  // if the words stop reaching aria-valuetext, which only screen readers hear.
  it('says the value with its unit, then the zone and the peak in words', () => {
    const gauge = (value: number, peak?: boolean) => <Gauge value={value} min={0} max={150} warning={90} danger={120} peak={peak} unit="°C" aria-label="Coolant" />;
    const { rerender } = render(gauge(60));
    expect(valueText()).toBe('60 °C');
    expect(screen.getByRole('meter').dataset.zone).toBe('safe');
    rerender(gauge(90));
    expect(valueText()).toBe('90 °C, high');
    expect(screen.getByRole('meter').dataset.zone).toBe('warning');
    rerender(gauge(131, true));
    expect(valueText()).toBe('131 °C, too high, peak');
    expect(screen.getByRole('meter').dataset.zone).toBe('danger');
  });

  // Invariant: one formatter, without the unit, serves the numbers, the readout and the value text;
  // the readout shows the value and unit only, without the zone and peak words; the words can be
  // replaced. Breaks if the unit is printed on every number, if the readout takes the value text, or
  // if `zoneLabels` or `peakLabel` stop reaching it.
  it('formats the numbers, the readout and the value text with one formatter', () => {
    render(
      <Gauge
        value={5.25}
        min={0}
        max={6}
        divisions={6}
        danger={5}
        peak
        unit="bar"
        formatValue={(v) => v.toFixed(1)}
        zoneLabels={{ danger: 'over pressure' }}
        peakLabel="burst"
        label="Pressure"
        showValue
      />,
    );
    expect(numbers()).toEqual(['0.0', '1.0', '2.0', '3.0', '4.0', '5.0', '6.0']);
    expect(screen.getByText('5.3 bar')).toBeTruthy();
    expect(screen.getByRole('meter', { name: 'Pressure' }).getAttribute('aria-valuetext')).toBe('5.3 bar, over pressure, burst');
  });

  // Invariant: numbers that would touch are thinned to every n-th from `min`; the maximum is always
  // printed, and the number before it is dropped when it would crowd the maximum's. Breaks with an
  // off-by-one in the step, counting from the maximum, or forgetting the maximum; the Divisions story
  // shows one thinned dial, not the dropped neighbour of the maximum.
  it('prints a number only where it has room, always the maximum', () => {
    const { rerender } = render(<Gauge value={0} max={1200} divisions={12} aria-label="Load" />);
    expect(numbers()).toEqual(['0', '300', '600', '900', '1,200']);
    // Seven intervals of 1,000: every second number from 0 reaches 6,000, which sits one interval from
    // the maximum, too close, so it is dropped.
    rerender(<Gauge value={0} max={7000} divisions={7} aria-label="Load" />);
    expect(numbers()).toEqual(['0', '2,000', '4,000', '7,000']);
    rerender(<Gauge value={0} aria-label="Load" />);
    expect(numbers()).toEqual(['0', '20', '40', '60', '80', '100']);
  });

  // Invariant: thresholds are clamped to the range, a zone given alone draws its band alone, and a
  // warning at or above danger is ignored with a development warning. Breaks if an inverted pair
  // draws overlapping bands or puts the value in the wrong zone, or if the check runs on clamped values
  // (a well-ordered pair beyond the range would warn); neither a story nor axe checks this.
  it('ignores a warning at or above danger, and clamps thresholds', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { rerender } = render(<Gauge value={85} warning={90} danger={80} aria-label="Load" />);
    expect(bands()).toEqual(['danger']);
    expect(screen.getByRole('meter').dataset.zone).toBe('danger');
    expect(console.warn).toHaveBeenCalledOnce();
    rerender(<Gauge value={50} warning={-40} aria-label="Load" />);
    expect(bands()).toEqual(['warning']);
    expect(screen.getByRole('meter').dataset.zone).toBe('warning');
    // A well-ordered pair beyond the range clamps to the maximum but is not inverted: no warning.
    rerender(<Gauge value={50} warning={200} danger={300} aria-label="Load" />);
    expect(console.warn).toHaveBeenCalledOnce();
    rerender(<Gauge value={50} aria-label="Load" />);
    expect(bands()).toEqual([]);
    expect(screen.getByRole('meter').dataset.zone).toBeUndefined();
  });

  // Invariant: the peak light changes at most once per third of a second and collapses the changes in
  // between into the latest, while `data-peak` and the value text follow the prop at once (WCAG 2.3.1).
  // Breaks if the hold is bypassed or also delays the text; no screenshot or axe rule can see timing.
  it('holds each change of the peak light for a third of a second, but never the text', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
    const gauge = (peak: boolean) => <Gauge value={50} peak={peak} aria-label="Level" />;
    const { rerender } = render(gauge(false));
    rerender(gauge(true));
    expect(lit()).toBe(true);
    rerender(gauge(false));
    expect(lit()).toBe(true);
    expect(screen.getByRole('meter').hasAttribute('data-peak')).toBe(false);
    expect(valueText()).toBe('50');
    rerender(gauge(true));
    rerender(gauge(false));
    act(() => vi.advanceTimersByTime(340));
    expect(lit()).toBe(false);
  });

  // Invariant: without `peak` no light is drawn; `false` draws it unlit. Breaks if `peak={false}` is
  // treated as absent, hiding a light the consumer asked for.
  it('draws the peak light only when peak is given', () => {
    const { rerender } = render(<Gauge value={50} aria-label="Level" />);
    expect(document.querySelector('[data-tone="danger"]')).toBeNull();
    rerender(<Gauge value={50} peak={false} aria-label="Level" />);
    expect(document.querySelector('[data-tone="danger"]')).not.toBeNull();
    expect(lit()).toBe(false);
  });

  // Invariant: a decorative gauge is hidden from assistive technology as a whole. Breaks if
  // `decorative` stops reaching the root (a nameless meter would then fail axe in every app using it).
  it('hides a decorative gauge', () => {
    render(<Gauge value={50} decorative />);
    expect(screen.queryByRole('meter')).toBeNull();
  });

  // Invariant: the types demand a name unless the gauge is decorative (gauge spec, *Accessibility*).
  // Breaks if the name union is loosened; checked by `bun run typecheck`.
  it('requires a name in its types', () => {
    // @ts-expect-error a gauge needs a label, aria-label, aria-labelledby or decorative
    const nameless = <Gauge value={50} />;
    // @ts-expect-error an absent label is no name
    const unlabelled = <Gauge value={50} label={undefined} />;
    expect([nameless, unlabelled]).toHaveLength(2);
  });
});
