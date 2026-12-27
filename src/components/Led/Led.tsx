import type { ComponentProps } from 'react';
import { blinkTiming, pulseTiming, useActivityClock, useReducedMotion } from './activity';
import { LedLight } from './LedLight';

export type LedTone = 'on' | 'success' | 'warning' | 'danger';
export type LedShape = 'round' | 'pill';
export type LedActivity = 'blink' | 'pulse';

export interface LedProps extends Omit<ComponentProps<'span'>, 'className' | 'children' | 'color' | 'role' | 'aria-label' | 'aria-hidden'> {
  /** Whether the light is on. Unlit, it is a dark lens whatever its tone. */
  lit?: boolean;
  /** The colour of the light while lit: the warm `on` light, or a status. */
  tone?: LedTone;
  /** `round` for a standalone light, `pill` for a light along an edge (on a key). */
  shape?: LedShape;
  /**
   * Makes the light meaningful: it becomes an image named by this text. Say both what the light
   * means and its state ("Recording: on", "Recording: off") and update it when `lit` or `tone`
   * changes. Without it, the light is decorative and hidden from assistive technology.
   */
  label?: string;
  /**
   * Makes a lit light call for attention: `blink` goes on and off once a second, `pulse` swells and
   * settles every two seconds and never looks unlit. It runs as a burst of about four seconds, then the
   * light holds steady lit; it starts again when the light turns on or the activity changes. Under reduced
   * motion the light stays steady. The activity is never announced: give the state in words too.
   */
  activity?: LedActivity | undefined;
  /**
   * Runs the activity until you remove it, instead of a four-second burst. You MUST then let the user
   * pause, stop or hide it (WCAG 2.2.2): render a control that removes `activity`, or remove it yourself
   * within five seconds.
   */
  continuous?: boolean;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A small status light in its socket, like an indicator lamp on hardware. It is never
 * interactive; it is sized from the surrounding text (set `font-size` to resize it).
 */
export function Led({ lit = false, tone = 'on', shape = 'round', activity, continuous = false, ...props }: LedProps) {
  const reducedMotion = useReducedMotion();
  const run = lit && activity && !reducedMotion ? `${activity}${continuous ? ' continuous' : ''}` : null;
  const tick = useActivityClock(run, activity === 'pulse' ? pulseTiming : blinkTiming, continuous);
  const moving = tick !== null;
  // A blink is dark on every odd tick; it starts lit and a burst ends lit. A pulse holds full for its lead
  // (tick 0), then fades down on every odd tick and back up on every even one, so a burst ends at full.
  const dark = moving && activity === 'blink' && tick % 2 === 1;
  const pulse = moving && activity === 'pulse' && tick > 0 ? (tick % 2 === 1 ? 'low' : 'high') : undefined;
  return (
    <LedLight
      {...props}
      tone={tone}
      shape={shape}
      lit={lit && !dark}
      pulse={pulse}
      data-activity={activity}
      data-active={moving ? '' : undefined}
    />
  );
}
