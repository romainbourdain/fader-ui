import { useEffect, useState, useSyncExternalStore } from 'react';
import { base } from '../../tokens/tokens';

/*
 * The clock of the activity lights (led-activity spec): Led's blink and pulse, and LedChase's running light.
 * Internal to the Led folder, never exported from the package.
 */

/** A duration token (`'200ms'`, `'1s'`) in milliseconds. */
const ms = (value: string) => (value.endsWith('ms') ? Number.parseFloat(value) : Number.parseFloat(value) * 1000);

const BLINK = ms(base['duration-led-blink']);
const PULSE = ms(base['duration-led-pulse']);
const STEP = ms(base['duration-led-chase-step']);
const BURST = ms(base['duration-led-burst']);

/** The fewest and most lights a chase row holds (led-activity spec, *LedChase*). */
export const CHASE_MIN = 3;
export const CHASE_MAX = 12;

/**
 * One activity's timing: the clock ticks every `step` ms, a cycle is `stepsPerCycle` ticks, and a burst
 * runs `burstCycles` whole cycles.
 */
export interface ActivityTiming {
  step: number;
  stepsPerCycle: number;
  burstCycles: number;
}

/** Blink: the light is lit for half a cycle, then dark for the other half. A burst is whole cycles. */
export const blinkTiming: ActivityTiming = { step: BLINK / 2, stepsPerCycle: 2, burstCycles: Math.floor(BURST / BLINK) };

/** Pulse: CSS draws the swell; the clock only ends the burst, on a whole cycle (at full brightness). */
export const pulseTiming: ActivityTiming = { step: PULSE / 2, stepsPerCycle: 2, burstCycles: Math.floor(BURST / PULSE) };

/** Chase: one tick per light; a cycle is one pass along the row, and a burst at least one pass. */
export function chaseTiming(count: number): ActivityTiming {
  return { step: STEP, stepsPerCycle: count, burstCycles: Math.max(1, Math.floor(BURST / (STEP * count))) };
}

/** The number of lights a chase row draws: a whole number from 3 to 12. */
export function chaseCount(count: number): number {
  return Number.isFinite(count) ? Math.min(CHASE_MAX, Math.max(CHASE_MIN, Math.round(count))) : CHASE_MIN;
}

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const motionQuery = () => (typeof window === 'undefined' || typeof window.matchMedia !== 'function' ? undefined : window.matchMedia(REDUCED_MOTION));
const subscribeReducedMotion = (onChange: () => void) => {
  const query = motionQuery();
  query?.addEventListener('change', onChange);
  return () => query?.removeEventListener('change', onChange);
};
const reducedMotionNow = () => motionQuery()?.matches ?? false;
const reducedMotionOnServer = () => false;

/** Whether the user asked for reduced motion; it follows changes to the setting. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, reducedMotionNow, reducedMotionOnServer);
}

interface Clock {
  run: string | null;
  tick: number;
  done: boolean;
}

/**
 * Counts ticks while `run` is set, from 0. A new `run` (a light turning on with an activity, another
 * mode, another row length) starts again from tick 0; `null` stops the clock. Unless `continuous`,
 * the clock stops itself after the burst's whole cycles. Returns the tick while the activity moves,
 * or `null` when it is still (stopped, or the burst is over).
 */
export function useActivityClock(run: string | null, timing: ActivityTiming, continuous: boolean): number | null {
  const [clock, setClock] = useState<Clock>({ run, tick: 0, done: false });
  // A new run restarts the clock during render, before anything paints (React: adjusting state on a prop change).
  const current = clock.run === run ? clock : { run, tick: 0, done: false };
  if (current !== clock) setClock(current);

  const { step, stepsPerCycle, burstCycles } = timing;
  const burstTicks = stepsPerCycle * burstCycles;
  const stopped = run === null || current.done;
  useEffect(() => {
    if (stopped) return undefined;
    const id = setInterval(() => {
      setClock((c) => {
        if (c.run !== run || c.done) return c;
        const tick = c.tick + 1;
        // A burst ends on a whole cycle, so a blink ends lit, a pulse at full and a chase after its last light.
        return { run, tick, done: !continuous && tick >= burstTicks && tick % stepsPerCycle === 0 };
      });
    }, step);
    return () => clearInterval(id);
  }, [run, stopped, step, stepsPerCycle, burstTicks, continuous]);

  return stopped ? null : current.tick;
}
