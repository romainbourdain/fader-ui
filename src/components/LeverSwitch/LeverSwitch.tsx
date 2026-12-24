import { Switch as BaseSwitch } from '@base-ui/react/switch';
import type { ComponentProps } from 'react';
import { Led } from '../Led';
import styles from './LeverSwitch.module.css';

interface LeverSwitchOwnProps extends Omit<ComponentProps<typeof BaseSwitch.Root>, 'className' | 'children' | 'render' | 'nativeButton'> {
  /**
   * Adds a round light on the inline-end side of the lever, lit while the switch is on. It is
   * decorative: the lever's direction already shows the state. Off by default.
   */
  light?: boolean;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The legends are printed in pairs: give both or neither. */
type LeverSwitchLegends =
  | {
      /** A short word printed above the lever's travel, for on ("On", "Arm"). Give `uncheckedLegend` with it. */
      checkedLegend: string;
      /** A short word printed below the lever's travel, for off ("Off", "Safe"). Give `checkedLegend` with it. */
      uncheckedLegend: string;
    }
  | { checkedLegend?: undefined; uncheckedLegend?: undefined };

export type LeverSwitchProps = LeverSwitchOwnProps & LeverSwitchLegends;

/**
 * An on/off switch for a setting that applies at once, drawn as a metal toggle lever mounted through
 * the panel: up is on, down is off. It behaves exactly like `Switch`, and suits module panels and
 * hardware showcases. Built on Base UI's Switch: name it with a `Label` or a Base UI field's label.
 */
export function LeverSwitch({ light = false, checkedLegend, uncheckedLegend, className, ...props }: LeverSwitchProps) {
  const legends = checkedLegend !== undefined || uncheckedLegend !== undefined;
  return (
    <BaseSwitch.Root
      {...props}
      className={className ? `${styles.root} ${className}` : styles.root}
      // The render function gives the light Base UI's checked state, controlled or not.
      render={(rootProps, state) => (
        <span {...rootProps}>
          <span className={styles.body} aria-hidden="true">
            {legends ? <span className={`${styles.legend} ${styles.checkedLegend}`}>{checkedLegend}</span> : null}
            <span className={styles.travel}>
              <span className={styles.collar} />
              <span className={styles.nut} />
              <BaseSwitch.Thumb className={styles.lever}>
                <span className={styles.rod} />
                <span className={styles.tip} />
              </BaseSwitch.Thumb>
            </span>
            {legends ? <span className={`${styles.legend} ${styles.uncheckedLegend}`}>{uncheckedLegend}</span> : null}
          </span>
          {light ? <Led lit={state.checked} /> : null}
        </span>
      )}
    />
  );
}
