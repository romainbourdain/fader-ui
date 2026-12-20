import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import type { ComponentProps } from 'react';
import styles from './Toggle.module.css';

export type ToggleSize = 'sm' | 'md' | 'lg';

export interface ToggleProps extends Omit<ComponentProps<typeof BaseToggle>, 'className'> {
  /** Height and padding of the pill. */
  size?: ToggleSize;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A glass button that stays on or off, such as a formatting or filter switch in a toolbar.
 * Off, it is an inset glass pill; on, it becomes a raised plate with a visible edge and a heavier label.
 * The state is exposed as `aria-pressed`. For a hardware key, use `Keycap`.
 *
 * Known limit: the heavier label is a little wider, so with a font that has the heavier weight,
 * turning the toggle on widens it and nudges what follows it in a row.
 */
export function Toggle({ size = 'md', className, ...props }: ToggleProps) {
  return <BaseToggle {...props} data-size={size} className={className ? `${styles.root} ${className}` : styles.root} />;
}
