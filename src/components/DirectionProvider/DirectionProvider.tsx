import { DirectionProvider as BaseDirectionProvider, useDirection as useBaseDirection } from '@base-ui/react/direction-provider';
import type { ReactNode } from 'react';
import styles from './DirectionProvider.module.css';

/** A reading direction: left to right or right to left. */
export type Direction = 'ltr' | 'rtl';

export interface DirectionProviderProps {
  /** The reading direction of everything inside. */
  direction?: Direction;
  /** The part of the page that reads in that direction. Put text in an element (a `p`, a `div`), not directly here. */
  children?: ReactNode;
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
 * their portal leaves the subtree. Nest one to switch direction for a part of the page.
 * The wrapper has no box of its own (`display: contents`), so it changes no layout, takes no role
 * or focus, and goes only where a `div` may (not inside a `p`, a `button` or a list). Without a box
 * it starts no paragraph either: text or inline elements put directly in it keep the direction of
 * the paragraph around it, so put them in a block such as a `p`. Built on Base UI's DirectionProvider.
 */
export function DirectionProvider({ direction = 'ltr', className, children }: DirectionProviderProps) {
  return (
    <BaseDirectionProvider direction={direction}>
      <div dir={direction} className={className ? `${styles.root} ${className}` : styles.root}>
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
