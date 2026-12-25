import { Button } from '@base-ui/react/button';
import { Toggle } from '@base-ui/react/toggle';
import type { ComponentProps, ReactNode } from 'react';
import { usePadStrike } from './usePadStrike';
import styles from './Pad.module.css';

/** The light the pad fills with when struck: the warm `on` light, or the display pixels' orange or lilac. */
export type PadTone = 'on' | 'orange' | 'lilac';
/** `momentary` fires an action on each strike; `latching` is an on/off button that stays lit while on. */
export type PadMode = 'momentary' | 'latching';

type ButtonRootProps = Omit<ComponentProps<typeof Button>, 'className' | 'children' | 'render' | 'nativeButton'>;
// `value` only matters inside a ToggleGroup, which pads are not part of (pad spec, *Out of scope*).
type ToggleRootProps = Omit<ComponentProps<typeof Toggle>, 'className' | 'children' | 'render' | 'nativeButton' | 'value'>;

interface PadOwnProps {
  /** The legend printed at the bottom-left of the face. It is the accessible name; without it, give the pad an `aria-label`. */
  children?: ReactNode;
  /** The light the face fills with while lit: `on` (the warm on light, default), `orange` or `lilac`. Unlit, every pad is the same dark face. */
  tone?: PadTone;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

interface PadMomentaryProps extends ButtonRootProps {
  /** `momentary` (default): a plain button that lights while held and fires on each strike. `latching`: a toggle button that stays lit while on. */
  mode?: 'momentary';
  pressed?: never;
  defaultPressed?: never;
  onPressedChange?: never;
}

interface PadLatchingProps extends ToggleRootProps {
  mode: 'latching';
  /** Latching only: whether the pad is on (controlled), from Base UI's Toggle. */
  pressed?: boolean;
  /** Latching only: whether the pad starts on (uncontrolled), from Base UI's Toggle. */
  defaultPressed?: boolean;
  /** Latching only: called when the pad is switched on or off, from Base UI's Toggle. */
  onPressedChange?: ToggleRootProps['onPressedChange'];
}

export type PadProps = PadOwnProps & (PadMomentaryProps | PadLatchingProps);

/**
 * A square backlit pad that lights from within when it is struck, like a pad on a sampler. Momentary
 * (default), it is a button whose light dies away after release; latching, it is a toggle button
 * (`aria-pressed`) that sits lower and stays lit while on. Sized from the surrounding text: set
 * `font-size` to resize it.
 */
export function Pad(props: PadProps) {
  const { mode = 'momentary', tone = 'on', children, className, ...rest } = props;
  const strike = usePadStrike(rest);

  const shared = {
    'data-mode': mode,
    'data-tone': tone,
    'data-held': strike.held ? '' : undefined,
    'data-struck': strike.struck === 'repeat' ? 'repeat' : strike.struck ? '' : undefined,
    className: className ? `${styles.root} ${className}` : styles.root,
    ...strike.handlers,
  };

  const content = (
    <>
      <span className={styles.well} aria-hidden="true">
        <span className={styles.pad}>
          <span className={styles.light} />
        </span>
      </span>
      {children != null && children !== false ? (
        <span className={styles.legend}>
          <span className={styles.legendText}>{children}</span>
        </span>
      ) : null}
    </>
  );

  // The mode picks the Base UI part: a toggle button for a latching pad, a plain button otherwise.
  if (mode === 'latching') {
    return (
      <Toggle {...(rest as ToggleRootProps)} {...shared}>
        {content}
      </Toggle>
    );
  }
  return (
    <Button {...(rest as ButtonRootProps)} {...shared}>
      {content}
    </Button>
  );
}
