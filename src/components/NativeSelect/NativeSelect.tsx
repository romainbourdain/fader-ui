import { Field as BaseField } from '@base-ui/react/field';
import type { ComponentProps } from 'react';
import styles from './NativeSelect.module.css';

export type NativeSelectSize = 'sm' | 'md' | 'lg';

type FieldControlProps = ComponentProps<typeof BaseField.Control>;

export interface NativeSelectProps
  extends Omit<ComponentProps<'select'>, 'className' | 'style' | 'size' | 'multiple' | 'value' | 'defaultValue'>,
    Pick<FieldControlProps, 'onValueChange'> {
  /** The chosen option's value, when controlled. Pair it with `onValueChange` (or `onChange`). */
  value?: string;
  /** The option chosen at first, when uncontrolled. Without it, the browser picks the first option. */
  defaultValue?: string;
  /** Height and padding of the field, matching `Input` and `Select.Trigger` of the same size; the text stays body size. Replaces the native `size` attribute. */
  size?: NativeSelectSize;
  /**
   * Extra class names for the outer box (the select and its chevron), appended after the component's
   * own class. Set width and layout here. The field's state attributes (`data-disabled`,
   * `data-invalid`…) are on the `<select>` inside, `.fader-nativeselect-select`.
   */
  className?: string;
  /** Inline style for the outer box, with `className`, so that a width set here moves the chevron with the field. */
  style?: ComponentProps<'span'>['style'];
}

/**
 * The browser's own select, drawn as an inset glass field like `Select.Trigger`, with a chevron at its
 * end. Its children are native `<option>` and `<optgroup>` elements; the list that opens is the
 * browser's (or the system's) menu, which keeps native behaviour on touch devices and in forms. An
 * option with `value=""` serves as a placeholder and shows in muted text while it is chosen. Built on
 * Base UI's Field control rendered as a `<select>`, so inside a `Field.Root` it takes the field's
 * label, description, disabled and invalid states and its validation (`required`).
 * One choice only: `multiple` (a list box) is not supported.
 */
export function NativeSelect({ size = 'md', className, style, ...props }: NativeSelectProps) {
  // Base UI types its control for an <input>; the props it forwards land on the <select> unchanged.
  const forwarded = props as FieldControlProps;
  return (
    <span data-size={size} className={className ? `${styles.root} ${className}` : styles.root} style={style}>
      <BaseField.Control {...forwarded} render={<select />} className={styles.select} />
      {/* Chevron drawn for fader-ui (clean-room rule 17), the same mark as Select.Icon's. */}
      <svg className={styles.icon} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
