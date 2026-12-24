import { DirectionProvider as BaseDirectionProvider, useDirection as useBaseDirection } from '@base-ui/react/direction-provider';
import type { ComponentProps } from 'react';
import styles from './DirectionProvider.module.css';

/** A reading direction: left to right or right to left. */
export type Direction = 'ltr' | 'rtl';

export interface DirectionProviderProps extends Omit<ComponentProps<'div'>, 'dir' | 'className'> {
  /** The reading direction of everything inside. */
  direction?: Direction;
  /**
   * Extra class names, appended after the component's own class. The wrapper has no box of its own
   * (`display: contents`), so only inherited properties such as `color` reach its children.
   */
  className?: string;
}

/**
 * Sets the reading direction of everything inside it, left to right by default. It wraps its
 * children in a `div` with that `dir`, which the CSS and the browser follow (logical properties,
 * text order), and gives the same direction to Base UI's direction context, which decides what the
 * arrow keys, logical sides (`inline-start`) and swipes mean, and which the popups carry over when
 * their portal leaves the subtree. The wrapper has no box of its own (`display: contents`), so it
 * changes no layout. Nest one to switch direction for a part of the page. Built on Base UI's
 * DirectionProvider.
 */
export function DirectionProvider({ direction = 'ltr', className, children, ...props }: DirectionProviderProps) {
  return (
    <BaseDirectionProvider direction={direction}>
      <div {...props} dir={direction} className={className ? `${styles.root} ${className}` : styles.root}>
        {children}
      </div>
    </BaseDirectionProvider>
  );
}

/**
 * The reading direction set by the closest `DirectionProvider`, or `'ltr'` outside any. It reads
 * the provider, not the `dir` attribute: a page that only sets `dir` reads as `'ltr'` here.
 */
export function useDirection(): Direction {
  return useBaseDirection();
}
