import { Field as BaseField } from '@base-ui/react/field';
import { createContext } from 'react';
import type { ComponentProps } from 'react';
import { Label as LabelText } from '../Label';
import styles from './Field.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

/**
 * True inside a fader-ui `Field.Root`. Base UI does not say publicly whether a field is around, and its
 * field parts throw without one; a fader-ui part built on them (OptionRow) reads this to say so by name.
 * Not exported from the package.
 */
export const FieldPresence = createContext(false);

export interface FieldRootProps extends Omit<ComponentProps<typeof BaseField.Root>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * Groups a form control with its label, help text and error message, stacked in a column. Built on
 * Base UI's Field: the control (fader-ui's `Input`, `Checkbox` or `RadioGroup`, or any Base UI control)
 * takes the field's name, description, disabled and invalid states, and its validation. In a radio
 * group, the field's label names the group and each option sits in a `Field.Item`.
 */
function Root({ className, ...props }: FieldRootProps) {
  return (
    <FieldPresence value>
      <BaseField.Root {...props} className={merge(styles.root, className)} />
    </FieldPresence>
  );
}

export interface FieldLabelProps extends Omit<ComponentProps<typeof BaseField.Label>, 'className' | 'render' | 'nativeLabel'> {
  /** Extra class names, appended after the component's own classes. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The field's visible name, drawn as fader-ui's `Label` and linked to the field's control. It fades when the field is disabled. */
function Label({ className, ...props }: FieldLabelProps) {
  return <BaseField.Label {...props} render={<LabelText />} className={merge(styles.label, className)} />;
}

export interface FieldItemProps extends Omit<ComponentProps<typeof BaseField.Item>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * One option of a radio group in a field, holding its own `Field.Label` (which wraps the `Radio`).
 * Without it, the field's label and the options' labels would share one naming scope, and the group
 * and its radios would take each other's names. `disabled` disables its option; it also follows the
 * field's disabled state.
 */
function Item({ className, ...props }: FieldItemProps) {
  return <BaseField.Item {...props} className={merge(styles.item, className)} />;
}

export interface FieldDescriptionProps extends Omit<ComponentProps<typeof BaseField.Description>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** Help text below the control, in muted caption type. The control's screen reader description points to it. */
function Description({ className, ...props }: FieldDescriptionProps) {
  return <BaseField.Description {...props} className={merge(styles.description, className)} />;
}

export interface FieldErrorProps extends Omit<ComponentProps<typeof BaseField.Error>, 'className' | 'render'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The error message, in danger caption type after a danger icon. Base UI shows it when the control
 * fails a check (its native constraints or `Field.Root`'s `validate`) or a form error names the field,
 * and hides it while the field is disabled. `Field.Root invalid` alone does not show it: when you set
 * the field invalid yourself, add `match`, which always shows it (disabled included).
 * `match="valueMissing"` (or another validity state) shows it only for that state.
 * Without children it shows the validation message (the browser's, or what `validate` returns).
 */
function ErrorMessage({ className, ...props }: FieldErrorProps) {
  return (
    <BaseField.Error
      {...props}
      className={merge(styles.error, className)}
      // Base UI hands over the consumer's children or, without them, the validation message.
      render={({ children, ...element }) => (
        <div {...element}>
          {/* Danger mark drawn for fader-ui (clean-room rule 17). */}
          <svg className={styles.icon} viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 4.75v3.75" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            <circle cx="8" cy="11.1" r="1" fill="currentColor" />
          </svg>
          <div className={styles.message}>{children}</div>
        </div>
      )}
    />
  );
}

/**
 * A form field: a label, a control, help text and an error message, stacked. Built on Base UI's
 * Field. Compose its parts around one control:
 * `Field.Root` > (`Field.Label`, `<Input />`, `Field.Description`, `Field.Error`). For a radio group:
 * `Field.Root` > (`Field.Label`, `<RadioGroup>` > `Field.Item` > `Field.Label` > (`<Radio />`, text), …).
 */
export const Field = { Root, Label, Item, Description, Error: ErrorMessage };
