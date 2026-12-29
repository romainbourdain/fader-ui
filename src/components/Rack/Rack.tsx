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
 * put some in a `Rack.Row` to set them side by side. It is a plain `div` with no role.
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
 * `flex: none` on itself. A plain `div`: give a meaningful bank `role="group"` and a name.
 */
function RackRow({ className, ...props }: RackRowProps) {
  return <div {...props} className={join(styles.row, className)} />;
}

/**
 * A chassis for module panels, as compound parts: `Rack.Root` (the frame, tray, ears and screws) and
 * `Rack.Row` (modules side by side).
 */
export const Rack = { Root: RackRoot, Row: RackRow };
