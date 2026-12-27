import type { ComponentProps } from 'react';
import type { LedShape, LedTone } from './Led';
import styles from './Led.module.css';

export interface LedLightProps extends Omit<ComponentProps<'span'>, 'className' | 'children' | 'color' | 'role' | 'aria-label' | 'aria-hidden'> {
  lit?: boolean;
  tone?: LedTone;
  shape?: LedShape;
  label?: string | undefined;
  /** Breathes between full and its low point (led-activity spec, *Pulse*), while lit. */
  pulsing?: boolean;
  className?: string | undefined;
}

/**
 * The light itself, as drawn by Led's styles: `Led` renders one, `LedChase` a row of them, each lit or
 * dark at its own place in the running light. Internal to the Led folder, never exported from the package.
 */
export function LedLight({ lit = false, tone = 'on', shape = 'round', label, pulsing = false, className, ...props }: LedLightProps) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  return (
    <span
      {...props}
      {...a11y}
      data-lit={lit ? '' : undefined}
      data-pulsing={lit && pulsing ? '' : undefined}
      data-tone={tone}
      data-shape={shape}
      className={className ? `${styles.root} ${className}` : styles.root}
    />
  );
}
