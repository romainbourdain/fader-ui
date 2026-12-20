import { Input as BaseInput } from '@base-ui/react/input';
import type { ComponentProps } from 'react';
import styles from './Input.module.css';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<ComponentProps<typeof BaseInput>, 'className' | 'size'> {
  /** Height and padding of the field; the text stays body size. Replaces the native `size` attribute; set a width with CSS instead. */
  size?: InputSize;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A single-line text field in inset glass. Built on Base UI's Input, so inside a Base UI field it
 * takes the field's label, description, disabled and invalid states.
 */
export function Input({ size = 'md', className, ...props }: InputProps) {
  return <BaseInput {...props} data-size={size} className={className ? `${styles.root} ${className}` : styles.root} />;
}
