import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import styles from './RadioGroup.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export interface RadioGroupProps<Value = unknown> extends Omit<BaseRadioGroup.Props<Value>, 'className'> {
  /**
   * How the radios are laid out: stacked in a column, or in a row that wraps. Arrow keys move in both
   * directions either way. In a right-to-left page, Left and Right follow Base UI's `DirectionProvider`,
   * not the `dir` attribute, so without that provider they move against the row.
   */
  orientation?: 'vertical' | 'horizontal';
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A set of radios of which one can be chosen, stacked or in a row. Built on Base UI's RadioGroup:
 * arrow keys move the choice, Tab enters and leaves the group. Name it with `aria-label`, or inside a
 * `Field.Root`, with the field's label; wrap each `Radio` and its text in a `Label` (in a field, a
 * `Field.Item` holding a `Field.Label`).
 */
export function RadioGroup<Value>({ orientation = 'vertical', className, ...props }: RadioGroupProps<Value>) {
  return <BaseRadioGroup data-orientation={orientation} {...props} className={merge(styles.group, className)} />;
}

export interface RadioProps<Value = unknown> extends Omit<BaseRadio.Root.Props<Value>, 'className' | 'children'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A small inset glass circle, one choice in a `RadioGroup`; chosen, it fills and shows a dot. Built on
 * Base UI's Radio. Name it by wrapping it in a `Label` with its text: that label lays out as a row and
 * fades when the radio is disabled.
 */
export function Radio<Value>({ className, ...props }: RadioProps<Value>) {
  return (
    <BaseRadio.Root {...props} className={merge(styles.radio, className)}>
      <BaseRadio.Indicator className={styles.indicator}>
        {/* Dot drawn for fader-ui (clean-room rule 17); in currentcolor, so it stays visible in forced colours. */}
        <svg className={styles.dot} viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="3.25" fill="currentColor" />
        </svg>
      </BaseRadio.Indicator>
    </BaseRadio.Root>
  );
}
