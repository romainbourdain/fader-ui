import { Toggle } from '@base-ui/react/toggle';
import { useRender } from '@base-ui/react/use-render';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import styles from './Keycap.module.css';

export type KeycapTone = 'cream' | 'ink' | 'teal' | 'coral' | 'orange' | 'lilac';
export type KeycapSize = 'md' | 'lg';

export interface KeycapProps extends Omit<ComponentProps<typeof Toggle>, 'className' | 'children' | 'render'> {
  /** The visible label. It is also the accessible name. */
  children: ReactNode;
  /**
   * Material of the key cap: a neutral (`cream`, `ink`) or one of the four accents (`teal`, `coral`,
   * `orange`, `lilac`). Without it, the key is cream, the default neutral, in both themes.
   */
  tone?: KeycapTone;
  /**
   * The side of the key's footprint, wall included: `md` is about 7 times the body text size, `lg` about 9
   * times, for a key that fills its module. The radius, the wall's share of the height and the light's
   * proportions are the same at both sizes; a long label widens the key, except in a `KeyBed` with `columns`.
   */
  size?: KeycapSize;
  /**
   * Decorative glyph at the top left of the face, drawn at a quarter of a medium key's width and a third of a
   * large one's. Pass an inline SVG that uses `currentColor`, as the node itself: the key sizes an `svg` that
   * is its direct child, and a glyph inside a wrapper keeps its own size. Hidden from assistive technology.
   */
  icon?: ReactNode;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A mechanical key that latches on and off, with a status light that is lit while it is on.
 * The on state is exposed as `aria-pressed`, shown by the light and by the key sitting lower.
 * It has no recess of its own: place it on a module panel, or several that touch in a `KeyBed`.
 */
export function Keycap({ children, tone, size = 'md', icon, className, ...props }: KeycapProps) {
  return (
    <Toggle {...props} data-tone={tone} data-size={size} className={className ? `${styles.root} ${className}` : styles.root}>
      <span className={styles.dish} aria-hidden="true" />
      <span className={styles.led} aria-hidden="true" />
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className={styles.label}>{children}</span>
    </Toggle>
  );
}

/** A whole number of columns, at least one; anything else leaves the keys in one row. */
function gridColumns(columns: number | undefined): number | undefined {
  return columns !== undefined && Number.isInteger(columns) && columns >= 1 ? columns : undefined;
}

export interface KeyBedProps extends Omit<ComponentProps<'div'>, 'className'> {
  /** The keys: `Keycap`s only, all of one size, in source order. */
  children?: ReactNode;
  /**
   * A whole number of columns: the keys then stand in a grid of equal cells, each key as wide as its cell,
   * and the bed is as wide as that many square keys. Where the container is too narrow for them, the grid
   * takes as many columns as fit and the keys widen to fill their cells. A cell does not grow with its label:
   * a long label wraps on the face and a word wider than the face breaks, so keep the labels short.
   * Without it the keys stand in one row, and wrap onto a new line of the same bed when they do not fit the width.
   */
  columns?: number;
  /**
   * The element to render instead of a `div`. The bed has no role and no name of its own: when its keys
   * form a set with a meaning, give it `role="group"` and an `aria-label` or `aria-labelledby`.
   */
  render?: useRender.RenderProp;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A key bed: a shallow dark well that a bank of `Keycap`s sits in, edge to edge. It is presentational
 * grouping, a plain `div` with no role, no keyboard model and no selection of its own: each key stays an
 * independent toggle button with its own tab stop. For one choice among several, use `ToggleGroup`.
 */
export function KeyBed({ columns, render, className, style, ref, ...props }: KeyBedProps) {
  const grid = gridColumns(columns);
  return useRender({
    render,
    ref,
    props: {
      ...props,
      'data-columns': grid,
      style: grid === undefined ? style : ({ ...style, '--_columns': grid } as CSSProperties),
      className: className ? `${styles.bed} ${className}` : styles.bed,
    },
  });
}
