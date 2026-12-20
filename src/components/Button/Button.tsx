import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps } from 'react';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<ComponentProps<typeof BaseButton>, 'className'> {
  /**
   * How strongly the button asks to be pressed. `primary` is a solid fill, for the one main action
   * of a view; `secondary` is raised glass; `ghost` has no fill until hovered; `destructive` is a
   * danger plate.
   */
  variant?: ButtonVariant;
  /** Height and padding of the pill. */
  size?: ButtonSize;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A pill-shaped glass button for actions. Built on Base UI's Button, so it can also render
 * another element through `render` (set `nativeButton={false}` when that element is not a button).
 */
export function Button({ variant = 'secondary', size = 'md', className, ...props }: ButtonProps) {
  return (
    <BaseButton
      {...props}
      data-variant={variant}
      data-size={size}
      className={className ? `${styles.root} ${className}` : styles.root}
    />
  );
}
