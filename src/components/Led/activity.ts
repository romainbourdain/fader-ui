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
const LIGHT_ON = ms(base['duration-light-on']);

/** The fewest and most lights a chase row holds (led-activity spec, *LedChase*). */
export const CHASE_MIN = 3;
export const CHASE_MAX = 12;

/**
 * One activity's timing: the clock ticks every `step` ms, a cycle is `stepsPerCycle` ticks, and a burst
 * runs `burstCycles` whole cycles. With a `lead`, tick 0 lasts `lead` ms and the cycles start at tick 1.
 */
export interface ActivityTiming {
  step: number;
  stepsPerCycle: number;
  burstCycles: number;
  lead?: number;
}

/** Blink: the light is lit for half a cycle, then dark for the other half. A burst is whole cycles. */
export const blinkTiming: ActivityTiming = { step: BLINK / 2, stepsPerCycle: 2, burstCycles: Math.floor(BURST / BLINK) };

/**
 * Pulse: the light fades down for half a cycle, then back up for the other half. A burst is whole cycles,
 * after a lead as long as the light-on fade, so a light that turns on pulsing first reaches full brightness.
 */
export const pulseTiming: ActivityTiming = { step: PULSE / 2, stepsPerCycle: 2, burstCycles: Math.floor(BURST / PULSE), lead: LIGHT_ON };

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

  const { step, stepsPerCycle, burstCycles, lead = 0 } = timing;
  const first = lead > 0 ? 1 : 0;
  const burstTicks = stepsPerCycle * burstCycles;
  const stopped = run === null || current.done;
  const tick = current.tick;
  useEffect(() => {
    if (stopped) return undefined;
    const id = setTimeout(
      () => {
        setClock((c) => {
          if (c.run !== run || c.done || c.tick !== tick) return c;
          const next = tick + 1;
          const cycled = next - first;
          // A burst ends on a whole cycle, so a blink ends lit, a pulse at full and a chase after its last light.
          return { run, tick: next, done: !continuous && cycled >= burstTicks && cycled % stepsPerCycle === 0 };
        });
      },
      tick === 0 && lead > 0 ? lead : step,
    );
    return () => clearTimeout(id);
  }, [run, stopped, tick, step, lead, first, stepsPerCycle, burstTicks, continuous]);

  return stopped ? null : tick;
}
