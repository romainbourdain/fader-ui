import { Switch as BaseSwitch } from '@base-ui/react/switch';
import type { ComponentProps } from 'react';
import { Led } from '../Led';
import styles from './Switch.module.css';

/** The accent material of the fill when the switch is on. */
export type SwitchTone = 'teal' | 'coral' | 'orange' | 'lilac';

export interface SwitchProps extends Omit<ComponentProps<typeof BaseSwitch.Root>, 'className' | 'children' | 'render' | 'nativeButton'> {
  /**
   * Adds a round light beside the track, lit while the switch is on. It is decorative: the cap's
   * position and the fill already show the state. Off by default.
   */
  light?: boolean;
  /**
   * The accent material that fills the track when the switch is on: `orange` (default), `lilac`, `teal` or `coral`.
   * @default 'orange'
   */
  tone?: SwitchTone;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * An on/off switch for a setting that applies at once, drawn as a hardware toggle: a cream cap that
 * slides along a sunken pill track, which fills with an accent material when on (orange by default,
 * or the `tone`). Built on Base UI's Switch: name it by wrapping it in a `Label` with its text, or
 * with a Base UI field's label.
 */
export function Switch({ light = false, tone = 'orange', className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root
      {...props}
      data-tone={tone}
      className={className ? `${styles.root} ${className}` : styles.root}
      // The render function gives the light Base UI's checked state, controlled or not.
      render={(rootProps, state) => (
        <span {...rootProps}>
          <span className={styles.bezel} aria-hidden="true">
            <span className={styles.track}>
              <BaseSwitch.Thumb className={styles.cap} />
            </span>
          </span>
          {light ? <Led lit={state.checked} /> : null}
        </span>
      )}
    />
  );
}
