import { Field as BaseField } from '@base-ui/react/field';
import { useContext } from 'react';
import type { ComponentProps } from 'react';
import { FieldPresence } from '../Field/Field';
import styles from './OptionRow.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

// The library build keeps `process.env.NODE_ENV` (Vite library mode) for the consumer's bundler to
// replace, as Base UI's own build does.
declare const process: { env: { NODE_ENV?: string } };

/**
 * Base UI's field parts throw outside a `Field.Root`, with a message that does not name OptionRow ("Base
 * UI error #28" in production), and Base UI has no public way to ask whether a field is around. So the
 * row asks fader-ui's own `Field.Root` and, in development, fails first with a message that names it.
 */
function useFieldCheck() {
  const inField = useContext(FieldPresence);
  if (process.env.NODE_ENV !== 'production' && !inField) {
    throw new Error(
      'fader-ui OptionRow: OptionRow must be placed inside <Field.Root> (fader-ui\'s own). Wrap the RadioGroup that holds the rows, or each checkbox row, in a Field.Root.',
    );
  }
}

export interface OptionRowRootProps extends Omit<ComponentProps<typeof BaseField.Item>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The row: a rounded glass box that holds one `Radio` or one `Checkbox`, then an `OptionRow.Title` and an
 * optional `OptionRow.Description`, in that order. It has no state of its own: it shows the checked,
 * disabled, read-only and invalid state of the control it holds. Selected, it takes the lilac plate, a
 * lilac edge and four corner brackets, on top of the control's own mark. The whole row is the control's
 * hit target. `disabled` disables the control it holds. Like `Field.Item`, which it is, it must sit in a
 * `Field.Root` (fader-ui's own: outside one it throws, and in development the error names OptionRow).
 */
function Root({ className, ...props }: OptionRowRootProps) {
  useFieldCheck();
  return <BaseField.Item {...props} className={merge(styles.root, className)} />;
}

export interface OptionRowTitleProps extends Omit<ComponentProps<typeof BaseField.Label>, 'className' | 'render' | 'nativeLabel'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The option's name, at body size: the control's label, and its accessible name. A click anywhere on the row acts as a click on it. */
function Title({ className, ...props }: OptionRowTitleProps) {
  return <BaseField.Label {...props} className={merge(styles.title, className)} />;
}

export interface OptionRowDescriptionProps extends Omit<ComponentProps<typeof BaseField.Description>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A line or two about the option, in muted caption type under the title. It is the control's description (`aria-describedby`), not part of its name. */
function Description({ className, ...props }: OptionRowDescriptionProps) {
  return <BaseField.Description {...props} className={merge(styles.description, className)} />;
}

/**
 * One radio or one checkbox presented as a whole row, with a title and a line of description: a plan among
 * plans, a method among methods. Built on Base UI's Field item, label and description, so the name, the
 * description and the keyboard are the control's own. Use it for a short list of options that each need a
 * description; a plain `Radio` or `Checkbox` in a `Label` stays the default. Compose its parts:
 * `Field.Root` > `OptionRow.Root` > (`<Radio />` or `<Checkbox />`, `OptionRow.Title`,
 * `OptionRow.Description`), with the radio rows inside a `RadioGroup`. The rows need the `Field.Root`
 * around them (Base UI's field parts throw without one): it also carries the group's label and its error
 * message.
 */
export const OptionRow = { Root, Title, Description };
