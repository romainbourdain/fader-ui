import { useRender } from '@base-ui/react/use-render';
import type { ComponentProps, CSSProperties } from 'react';
import styles from './Rack.module.css';

function join(own: string | undefined, extra: string | undefined): string | undefined {
  return extra ? `${own} ${extra}` : own;
}

/**
 * The turn of each screw's slot, top then bottom, for the inline-start and inline-end ears. Fixed, so
 * the screws look hand-fitted and every render (and every screenshot) is the same (rack spec, *Screws*).
 */
const SCREW_TURNS = {
  start: ['-28deg', '52deg'],
  end: ['17deg', '-63deg'],
} as const;

/** One ear: a flange with two screws in oval slots and an engraved seam on its inner side. Decorative. */
function Ear({ side }: { side: 'start' | 'end' }) {
  return (
    <div className={styles.ear} data-side={side} aria-hidden="true">
      {SCREW_TURNS[side].map((turn) => (
        <span key={turn} className={styles.slot}>
          <span className={styles.screw} style={{ '--_turn': turn } as CSSProperties} />
        </span>
      ))}
    </div>
  );
}

export interface RackRootProps extends Omit<ComponentProps<'div'>, 'className'> {
  /**
   * Draws a rack ear, screwed in, on each side of the frame, and the rails round the tray that the ears
   * attach to (default). `false` leaves the tray alone, with its rim and no rails: for a showcase device,
   * a rack in a narrow column or several racks stacked. Below about 20x the body text size the ears and
   * the rails are left out anyway, whatever this prop says; `data-ears` always reflects the prop.
   */
  ears?: boolean;
  /**
   * The element to render instead of a `div`, such as `<section />` for a rack that is a major part of
   * the page (name it with `aria-label` or `aria-labelledby`).
   */
  render?: useRender.RenderProp;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A chassis that holds module panels (`Card variant="module"`) and makes them read as one device: a
 * recessed tray, in a frame of rails with a screwed-in rack ear on each side unless `ears` is `false`. Modules stack from top to bottom;
 * put some in a `Rack.Row` to set them side by side, and in `Rack.Cell`s to give them unequal shares of
 * the row. It is a plain `div` with no role.
 */
function RackRoot({ ears = true, render, className, children, ref, ...props }: RackRootProps) {
  return useRender({
    render,
    ref,
    props: {
      ...props,
      'data-ears': ears ? '' : undefined,
      className: join(styles.root, className),
      children: (
        <>
          {ears && <Ear side="start" />}
          <div className={styles.tray}>{children}</div>
          {ears && <Ear side="end" />}
        </>
      ),
    },
  });
}

export interface RackRowProps extends Omit<ComponentProps<'div'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * One shelf of modules side by side, in source order from the inline start. Each module gets an equal
 * share of the width and the height of the tallest; modules that would get narrower than about 12x
 * the body text size wrap onto a new line. A module with a width of its own opts out by setting
 * `flex: none` on itself. Put modules in `Rack.Cell`s to give them unequal shares or to stack some
 * beside a tall one. A plain `div`: give a meaningful bank `role="group"` and a name.
 */
function RackRow({ className, ...props }: RackRowProps) {
  return <div {...props} className={join(styles.row, className)} />;
}

export interface RackCellProps extends Omit<ComponentProps<'div'>, 'className'> {
  /**
   * The cell's share of its row, a whole number from 1 (anything else is rounded, and 1 when it is not a
   * number from 1): a row shares its width among its cells in proportion to their spans. A module placed
   * directly in the row counts as 1 too, but it keeps its own inline padding and border on top of that
   * share, so it comes out a little wider than a cell of 1: for exact shares, put every module of the
   * row in a cell. Rendered as `data-span`. Whatever its span, a cell never gets narrower than an
   * ordinary module (about 12x the body text size): cells that do not fit continue on a new line of the
   * row, which shares its own width by span.
   */
  span?: number;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * Inside a `Rack.Row`, a column that holds one module or a stack of modules and takes `span` shares of
 * the row's width, so a device can be a mosaic: a tall module beside two stacked ones. Its modules
 * stack from top to bottom, a rack gutter apart, in source order; the cells of a row are as tall as
 * the tallest, and the modules of a cell share that height equally unless their content needs more.
 * A plain `div` with no role.
 */
function RackCell({ span = 1, className, style, ...props }: RackCellProps) {
  // A whole number from 1: a share of 0 or less would leave the cell out of the sharing, and one that is
  // not a finite number would be an invalid value for the row's styles.
  const share = Number.isFinite(span) ? Math.max(1, Math.round(span)) : 1;
  // The consumer's own style, plus the one custom property the row's sharing reads.
  const shared = { ...style, '--_span': share } as CSSProperties;
  return <div {...props} data-span={share} className={join(styles.cell, className)} style={shared} />;
}

/**
 * A chassis for module panels, as compound parts: `Rack.Root` (the frame, tray, ears and screws),
 * `Rack.Row` (modules side by side) and `Rack.Cell` (in a row, a share of its width and a stack of modules).
 */
export const Rack = { Root: RackRoot, Row: RackRow, Cell: RackCell };
