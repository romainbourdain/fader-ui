import type { ComponentProps } from 'react';
import type { LedShape, LedTone } from '../Led';
import { chaseCount, chaseTiming, useActivityClock, useReducedMotion } from '../Led/activity';
import { LedLight } from '../Led/LedLight';
import styles from './LedChase.module.css';

export interface LedChaseProps extends Omit<ComponentProps<'span'>, 'className' | 'children' | 'color' | 'role' | 'aria-label' | 'aria-hidden'> {
  /** The number of lights in the row, from 3 to 12. */
  count?: number;
  /**
   * Whether the chase is on. Lit, one running light crosses the row from the inline start to the end
   * and starts again; unlit, every light is dark.
   */
  lit?: boolean;
  /** The colour of every light in the row while lit. */
  tone?: LedTone;
  /** The shape of every light: `round` or `pill`. */
  shape?: LedShape;
  /**
   * Makes the row meaningful: it becomes one image named by this text. Name the state the chase stands
   * for ("Searching for devices"), not the motion, and update it when that state changes. Without it,
   * the row is decorative and hidden from assistive technology.
   */
  label?: string;
  /**
   * Runs the chase until `lit` turns false, instead of a burst of about four seconds. You MUST then let
   * the user pause, stop or hide it (WCAG 2.2.2): render a control that turns it off, or turn it off
   * yourself within five seconds.
   */
  continuous?: boolean;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A row of status lights that one running light crosses again and again, like the scanning row on a
 * piece of test equipment. It runs as a burst of whole passes (about four seconds), then every light
 * holds steady lit; under reduced motion the lit row is steady from the start. It is never interactive.
 */
export function LedChase({ count = 5, lit = false, tone = 'on', shape = 'round', label, continuous = false, className, ...props }: LedChaseProps) {
  const lights = chaseCount(count);
  const reducedMotion = useReducedMotion();
  const run = lit && !reducedMotion ? `${lights}${continuous ? ' continuous' : ''}` : null;
  const tick = useActivityClock(run, chaseTiming(lights), continuous);
  // The one clock picks the running light, so the lights never drift apart. Still and lit, all are lit.
  const running = tick === null ? null : tick % lights;
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  return (
    <span
      {...props}
      {...a11y}
      data-lit={lit ? '' : undefined}
      data-active={running === null ? undefined : ''}
      data-tone={tone}
      data-shape={shape}
      className={className ? `${styles.root} ${className}` : styles.root}
    >
      {Array.from({ length: lights }, (_, index) => (
        <LedLight key={index} lit={lit && (running === null || running === index)} tone={tone} shape={shape} />
      ))}
    </span>
  );
}
