import { OTPField } from '@base-ui/react/otp-field';
import type { ComponentProps } from 'react';
import styles from './OtpInput.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export type OtpInputSize = 'sm' | 'md' | 'lg';

export interface OtpInputRootProps extends Omit<ComponentProps<typeof OTPField.Root>, 'className'> {
  /** Size of every box: its side and its character. */
  size?: OtpInputSize;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A row of single-character boxes for a one-time code, a PIN or any short fixed-length code. Holds
 * the value (`value`/`defaultValue`, `onValueChange`, `onValueComplete`), the number of boxes
 * (`length`, required: render that many `OtpInput.Input`) and what may be typed (`validationType`,
 * digits by default). It is a `group`, named by a `Field.Label` in a `Field.Root`, or by a `<label>`
 * whose `htmlFor` matches its `id`. Inside a Base UI field it takes the field's disabled and invalid
 * states and its validation; `mask` hides the characters.
 */
function Root({ size = 'md', className, ...props }: OtpInputRootProps) {
  return <OTPField.Root {...props} data-size={size} className={merge(styles.root, className)} />;
}

export interface OtpInputInputProps extends Omit<ComponentProps<typeof OTPField.Input>, 'className' | 'render'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * One box: a square of inset glass with a hairline edge that holds one character, centred. Typing
 * fills it and moves on to the next box; pasting fills them all. The first box is named by the
 * field's label. The others are named "Character 2 of 6" and so on; pass `aria-label` (or
 * `aria-labelledby`) to translate them. Base UI ignores `aria-label` on the first box.
 */
function Input({ className, ...props }: OtpInputInputProps) {
  // An empty name counts as none, so the box still gets its position.
  const named = Boolean(props['aria-label'] || props['aria-labelledby']);
  return (
    <OTPField.Input
      {...props}
      className={merge(styles.input, className)}
      // Base UI names every box after the field's label unless it is given its own name, so a screen
      // reader would announce the same name for all of them. Boxes after the first one get their position.
      render={(element, state) =>
        named || state.index === 0 ? (
          <input {...element} />
        ) : (
          <input {...element} aria-labelledby={undefined} aria-label={`Character ${state.index + 1} of ${state.length}`} />
        )
      }
    />
  );
}

export interface OtpInputSeparatorProps extends Omit<ComponentProps<typeof OTPField.Separator>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A short dash between two groups of boxes, as in `123–456`. */
function Separator({ className, ...props }: OtpInputSeparatorProps) {
  return <OTPField.Separator {...props} className={merge(styles.separator, className)} />;
}

/**
 * A row of single-character boxes in inset glass for a one-time code. Built on Base UI's OTP Field.
 * Compose its parts: `OtpInput.Root length={6}` > six `OtpInput.Input`, with an optional
 * `OtpInput.Separator` between groups.
 */
export const OtpInput = { Root, Input, Separator };
