import { Separator as BaseSeparator } from '@base-ui/react/separator';
import type { ComponentProps } from 'react';
import styles from './Separator.module.css';

export interface SeparatorProps extends Omit<ComponentProps<typeof BaseSeparator>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A hairline that divides content, horizontal by default (`orientation="vertical"` for a row).
 * Built on Base UI's Separator, which exposes it as `role="separator"`.
 */
export function Separator({ className, ...props }: SeparatorProps) {
  return <BaseSeparator {...props} className={className ? `${styles.root} ${className}` : styles.root} />;
}
