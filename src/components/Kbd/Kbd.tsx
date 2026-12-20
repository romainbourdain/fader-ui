import type { ComponentProps } from 'react';
import styles from './Kbd.module.css';

export interface KbdProps extends ComponentProps<'kbd'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A key on the keyboard, drawn as a miniature keycap, as a native `<kbd>`. It only depicts a key
 * and does nothing when clicked. For a combination, put one `Kbd` per key next to each other.
 */
export function Kbd({ className, ...props }: KbdProps) {
  return <kbd {...props} className={className ? `${styles.root} ${className}` : styles.root} />;
}
