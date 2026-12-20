import type { ComponentProps } from 'react';
import styles from './Label.module.css';

export interface LabelProps extends ComponentProps<'label'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * The visible name of a form control, as a native `<label>`. Link it to its control with `htmlFor`,
 * or wrap the control. In a Base UI field, render it through the field's label,
 * `<Field.Label render={<Label />}>`, so it is linked to the field's control and follows its disabled state.
 */
export function Label({ className, ...props }: LabelProps) {
  // Base UI has no label part outside a field (Field.Label requires Field.Root), so this is a native label.
  return <label {...props} className={className ? `${styles.root} ${className}` : styles.root} />;
}
