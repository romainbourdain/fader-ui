import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LedChase } from '../LedChase';
import { Led } from './Led';

/*
 * The activity lights' limits (led-activity spec): every burst stops by itself within five seconds
 * (WCAG 2.2.2), no light comes on more than three times in any second (WCAG 2.3.1), and nothing moves
 * under reduced motion. The timings are computed from tokens, so these run the real components on
 * fake timers and watch what they render.
 */

interface Sample {
  time: number;
  lit: boolean[];
  active: boolean;
}

/** Advances fake time in 50 ms steps, letting React render between them (the clock schedules each tick after the last). */
function advance(duration: number) {
  for (let time = 0; time < duration; time += 50) {
    act(() => {
      vi.advanceTimersByTime(50);
    });
  }
}

/** Advances fake time in 50 ms steps for `duration` ms, recording which lights are lit and whether the root moves. */
function record(root: HTMLElement, duration: number): Sample[] {
  const lights = root.childElementCount > 0 ? Array.from(root.children) : [root];
  const read = (time: number) => ({ time, lit: lights.map((l) => l.hasAttribute('data-lit')), active: root.hasAttribute('data-active') });
  const samples: Sample[] = [read(0)];
  for (let time = 50; time <= duration; time += 50) {
    act(() => {
      vi.advanceTimersByTime(50);
    });
    samples.push(read(time));
  }
  return samples;
}

/** The most times one light comes on within any one second; being lit at the start counts as coming on. */
function maxOnsetsPerSecond(samples: Sample[]): number {
  let most = 0;
  for (let light = 0; light < (samples[0]?.lit.length ?? 0); light++) {
    const onsets = samples.filter((s, i) => s.lit[light] && !samples[i - 1]?.lit[light]).map((s) => s.time);
    for (const start of onsets) most = Math.max(most, onsets.filter((t) => t >= start && t < start + 1000).length);
  }
  return most;
}

/** When the activity stopped moving, or `null` if it still moved at the end. */
const stoppedAt = (samples: Sample[]) => samples.find((s) => !s.active)?.time ?? null;

const reduceMotion = () =>
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduce'), addEventListener() {}, removeEventListener() {} }));

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('activity lights', () => {
  // Invariant: a blink comes on at most three times a second (it goes dark in between), and its burst
  // stops by itself within five seconds, then holds lit. Breaks if the blink's half cycle or burst is
  // computed wrongly from the tokens, or if the burst never stops.
  it('blinks under three flashes a second, then holds lit within five seconds', () => {
    render(<Led lit activity="blink" data-testid="led" />);
    const samples = record(screen.getByTestId('led'), 8000);
    expect(samples.some((s) => s.active && !s.lit[0])).toBe(true);
    expect(maxOnsetsPerSecond(samples)).toBeLessThanOrEqual(3);
    const stop = stoppedAt(samples);
    expect(stop).not.toBeNull();
    expect(stop).toBeLessThan(5000);
    expect(samples.filter((s) => s.time >= (stop ?? 0)).every((s) => s.lit[0] && !s.active)).toBe(true);
  });

  // Invariant: a pulse starts at full brightness (no low target before the light-on lead), never looks
  // unlit, and its burst stops by itself within five seconds, after whole cycles: the last half cycle is a
  // full one back up to full brightness. Breaks if the lead is dropped (a light mounted pulsing would start at
  // its low point), the burst is counted without the lead (it would stop at the low point and jump up), the
  // pulse is drawn as a blink, or its burst never stops.
  it('pulses from full without going dark, then holds lit within five seconds', () => {
    render(<Led lit activity="pulse" data-testid="led" />);
    const led = screen.getByTestId('led');
    const targets = [led.getAttribute('data-pulse')];
    for (let time = 50; time <= 8000; time += 50) {
      act(() => {
        vi.advanceTimersByTime(50);
      });
      targets.push(led.getAttribute('data-pulse'));
      expect(led).toHaveAttribute('data-lit');
    }
    expect(targets[0]).toBeNull();
    expect(targets[4]).toBe('low');
    const start = targets.indexOf('low');
    const stop = targets.findIndex((target, i) => i > start && target === null);
    expect(stop * 50).toBeLessThan(5000);
    // Low and high alternate in whole cycles, and the burst stops after a whole half cycle going up.
    const halves = targets.slice(start, stop).filter((target, i, all) => target !== all[i - 1]);
    expect(halves).toEqual(['low', 'high', 'low', 'high']);
    expect(targets.slice(stop - 19, stop).every((target) => target === 'high')).toBe(true);
    expect(led).not.toHaveAttribute('data-active');
  });

  // Invariant: for every row length (3 to 12, and counts outside that clamped to it), no light of a chase
  // comes on more than three times a second, the burst is at least one whole pass and stops within five
  // seconds, and then every light is lit. Breaks if the step, the pass count or the clamp of `count`
  // changes (a row of one light would flash five times a second), or the burst never stops.
  it('chases under three flashes a second per light, for one pass or more, within five seconds', () => {
    for (const requested of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 40]) {
      const { unmount } = render(<LedChase lit count={requested} data-testid="chase" />);
      const row = screen.getByTestId('chase');
      const count = row.childElementCount;
      expect(count).toBe(Math.min(12, Math.max(3, requested)));
      const samples = record(row, 8000);
      expect(maxOnsetsPerSecond(samples), `${count} lights`).toBeLessThanOrEqual(3);
      const stop = stoppedAt(samples);
      expect(stop, `${count} lights`).toBeLessThan(5000);
      // Every light has been the running light before the row settles.
      for (let light = 0; light < count; light++) {
        expect(samples.some((s) => s.active && s.lit.filter(Boolean).length === 1 && s.lit[light]), `${count} lights: light ${light}`).toBe(true);
      }
      expect(samples.filter((s) => s.time >= (stop ?? 0)).every((s) => s.lit.every(Boolean)), `${count} lights`).toBe(true);
      unmount();
    }
  });

  // Invariant: `continuous` keeps the activity moving past the burst until it is removed, and removing
  // it stops at once. Breaks if `continuous` is not passed to the clock (on Led or on LedChase).
  it('keeps moving while continuous, and stops when the activity is removed', () => {
    const { rerender } = render(
      <>
        <Led lit activity="blink" continuous data-testid="led" />
        <LedChase lit continuous data-testid="chase" />
      </>,
    );
    advance(20000);
    expect(screen.getByTestId('led')).toHaveAttribute('data-active');
    expect(screen.getByTestId('chase')).toHaveAttribute('data-active');
    rerender(
      <>
        <Led lit continuous data-testid="led" />
        <LedChase continuous data-testid="chase" />
      </>,
    );
    expect(screen.getByTestId('led')).not.toHaveAttribute('data-active');
    expect(screen.getByTestId('led')).toHaveAttribute('data-lit');
    expect(screen.getByTestId('chase')).not.toHaveAttribute('data-active');
  });

  // Invariant: a change of tone during a burst does not restart it, but turning the light on again does.
  // Breaks if the tone becomes part of what starts a burst, or if a light turned off and on again
  // stays still.
  it('restarts a burst when the light turns on again, not on a change of tone', () => {
    const { rerender } = render(<Led lit activity="blink" data-testid="led" />);
    const led = screen.getByTestId('led');
    advance(3000);
    rerender(<Led lit activity="blink" tone="danger" data-testid="led" />);
    advance(1500);
    expect(led).not.toHaveAttribute('data-active');
    rerender(<Led activity="blink" tone="danger" data-testid="led" />);
    rerender(<Led lit activity="blink" tone="danger" data-testid="led" />);
    expect(led).toHaveAttribute('data-active');
  });

  // Invariant: under reduced motion nothing moves: a blinking or pulsing light is steadily lit and a lit
  // chase row has every light steadily lit. Breaks if the reduced-motion query is ignored (the CSS only
  // removes the fades and the pulse; the blink and the chase are driven by the clock).
  it('stays still and lit under reduced motion', () => {
    reduceMotion();
    render(
      <>
        <Led lit activity="blink" continuous data-testid="blink" />
        <Led lit activity="pulse" data-testid="pulse" />
        <LedChase lit count={4} data-testid="chase" />
      </>,
    );
    for (const id of ['blink', 'pulse', 'chase']) {
      const samples = record(screen.getByTestId(id), 3000);
      expect(samples.every((s) => !s.active && s.lit.every(Boolean)), id).toBe(true);
    }
    expect(screen.getByTestId('pulse')).not.toHaveAttribute('data-pulse');
  });
});
