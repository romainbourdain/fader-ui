import { Toggle } from '@base-ui/react/toggle';
import type { ComponentProps, ReactNode } from 'react';
import styles from './Keycap.module.css';

export type KeycapTone = 'cream' | 'ink' | 'teal' | 'coral' | 'orange' | 'lilac';

export interface KeycapProps extends Omit<ComponentProps<typeof Toggle>, 'className' | 'children' | 'render'> {
  /** The visible label. It is also the accessible name. */
  children: ReactNode;
  /**
   * Material of the key cap: a neutral (`cream`, `ink`) or one of the four accents (`teal`, `coral`,
   * `orange`, `lilac`). Without it, the theme's neutral: cream in the light theme, ink in the dark theme.
   */
  tone?: KeycapTone;
  /** Decorative glyph above the label. Hidden from assistive technology. */
  icon?: ReactNode;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A mechanical key that latches on and off, with a status light that is lit while it is on.
 * The on state is exposed as `aria-pressed`, shown by the light and by the key sitting lower.
 */
export function Keycap({ children, tone, icon, className, ...props }: KeycapProps) {
  return (
    <Toggle {...props} data-tone={tone} className={className ? `${styles.root} ${className}` : styles.root}>
      <span className={styles.led} aria-hidden="true" />
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className={styles.label}>{children}</span>
    </Toggle>
  );
}
