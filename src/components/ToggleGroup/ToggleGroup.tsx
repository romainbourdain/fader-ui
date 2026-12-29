import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group';
import type { RefAttributes } from 'react';
import styles from './ToggleGroup.module.css';

export interface ToggleGroupProps<Value extends string = string>
  extends Omit<BaseToggleGroup.Props<Value>, 'className'>, RefAttributes<HTMLDivElement> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A row (or column) of `Toggle`s on one inset glass pill bed, sharing one value: only one is on at a time,
 * or several with `multiple`. Each `Toggle` needs a `value`; the group's `value`/`defaultValue` is the
 * list of the values that are on. Arrow keys move between the toggles, Home and End go to the ends.
 *
 * Inside the bed, an off toggle drops its own pill and an on toggle keeps its raised pill, its edge and its
 * heavier label; the bed is a pill in a row and, in a column, a rounded column concentric with the toggles. Give the group a name with
 * `aria-label` or `aria-labelledby`. The size is chosen on each `Toggle`; the bed adds its padding around them.
 */
export function ToggleGroup<Value extends string = string>({ className, ...props }: ToggleGroupProps<Value>) {
  return <BaseToggleGroup<Value> {...props} className={className ? `${styles.root} ${className}` : styles.root} />;
}
