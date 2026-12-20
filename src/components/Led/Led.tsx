import type { ComponentProps } from 'react';
import styles from './Led.module.css';

export type LedTone = 'on' | 'success' | 'warning' | 'danger';
export type LedShape = 'round' | 'pill';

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
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A small status light in its socket, like an indicator lamp on hardware. It is never
 * interactive; it is sized from the surrounding text (set `font-size` to resize it).
 */
export function Led({ lit = false, tone = 'on', shape = 'round', label, className, ...props }: LedProps) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  return (
    <span
      {...props}
      {...a11y}
      data-lit={lit ? '' : undefined}
      data-tone={tone}
      data-shape={shape}
      className={className ? `${styles.root} ${className}` : styles.root}
    />
  );
}
