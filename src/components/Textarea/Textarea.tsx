import { Input as BaseInput } from '@base-ui/react/input';
import type { ComponentProps } from 'react';
import styles from './Textarea.module.css';

export type TextareaSize = 'sm' | 'md' | 'lg';

type BaseInputProps = ComponentProps<typeof BaseInput>;

export interface TextareaProps
  extends Omit<ComponentProps<'textarea'>, 'className' | 'value' | 'defaultValue'>,
    Pick<BaseInputProps, 'onValueChange'> {
  /** The text, when controlled. Pair it with `onValueChange` (or `onChange`). */
  value?: string;
  /** The initial text, when uncontrolled. */
  defaultValue?: string;
  /** Visible lines of text before it scrolls; the field can still be dragged taller. Defaults to 3. */
  rows?: number;
  /** Padding and minimum height, matching `Input` of the same size; the text stays body size. */
  size?: TextareaSize;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A multi-line text field in inset glass, the sibling of `Input`. Built on Base UI's Input rendered as a
 * `<textarea>`, so inside a Base UI field it takes the field's label, description, disabled and invalid
 * states and its validation.
 */
export function Textarea({ size = 'md', rows = 3, className, ...props }: TextareaProps) {
  // Base UI types its Input for an <input>; the props it forwards land on the <textarea> unchanged.
  const forwarded = { ...props, rows } as BaseInputProps;
  return (
    <BaseInput
      {...forwarded}
      render={<textarea />}
      data-size={size}
      className={className ? `${styles.root} ${className}` : styles.root}
    />
  );
}
