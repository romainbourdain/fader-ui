import { useRender } from '@base-ui/react/use-render';
import type { ComponentProps, Ref } from 'react';
import styles from './EmbossedLabel.module.css';

export type EmbossedLabelTone = 'ink' | 'teal' | 'coral' | 'orange' | 'lilac';

export interface EmbossedLabelProps extends Omit<ComponentProps<'span'>, 'className'> {
  /**
   * The colour of the tape: near-black `ink` (default), or a deep `teal`, `coral`, `orange` or `lilac`.
   * It is the same in both themes, and it is decoration: never use it to show a status.
   */
  tone?: EmbossedLabelTone;
  /**
   * The element to render instead of a `span`, such as `<h2 />` for a heading or `<label htmlFor="…" />`
   * for a control's label. The tape stays on an inline span inside it, so a wrapped label is one piece
   * of tape per line.
   */
  render?: useRender.RenderProp;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A short name on a strip of plastic label tape with raised letters, as if punched out on a label
 * maker and stuck on the device. It is static text, never a control, and takes the font size of the
 * text around it.
 */
export function EmbossedLabel({ tone = 'ink', render, className, children, ref, ...props }: EmbossedLabelProps) {
  return useRender({
    render,
    defaultTagName: 'span',
    ref: ref as Ref<HTMLElement> | undefined,
    props: {
      ...props,
      'data-tone': tone,
      className: className ? `${styles.root} ${className}` : styles.root,
      // The tape is drawn on an inline span, so it breaks into one piece per line whatever the root is.
      children: <span className={styles.tape}>{children}</span>,
    },
  });
}
