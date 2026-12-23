import type { ComponentProps } from 'react';
import styles from './Skeleton.module.css';

export type SkeletonShape = 'text' | 'block' | 'circle';

export interface SkeletonProps extends Omit<ComponentProps<'span'>, 'className' | 'children'> {
  /**
   * The shape it stands in for. `text` is one line of the surrounding text: as tall as its line
   * box, so a stack of them takes the height the lines will take. `block` is an image or a panel,
   * 16:9 by default. `circle` is an avatar or an icon, a control's height across by default.
   * Every shape fills its container's width (except `circle`); size it with `className` or `style`.
   * @default 'text'
   */
  shape?: SkeletonShape;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A placeholder in the shape of content that is still loading: the muted text colour of the
 * surface it sits on, ghosted, with a faint light band crossing it now and then. Under reduced
 * motion it stays still.
 *
 * It is decorative and hidden from assistive technology. Mark the region that is loading with
 * `aria-busy="true"` (and set it back to `false` when the content arrives); to announce the wait,
 * add a status message there too, such as a `Spinner` with a `label`.
 */
export function Skeleton({ shape = 'text', className, ...props }: SkeletonProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      data-shape={shape}
      className={className ? `${styles.root} ${className}` : styles.root}
    />
  );
}
