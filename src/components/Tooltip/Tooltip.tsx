import { useDirection } from '@base-ui/react/direction-provider';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import type { ComponentProps } from 'react';
import styles from './Tooltip.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

/**
 * How close, in CSS pixels, the arrow may come to the popup's ends. It matches `--fader-radius-panel`
 * (1.25rem at the default root size), so the arrow stays on the straight part of the edge and never
 * hangs off a rounded corner. Base UI takes a number here, not a CSS length.
 */
const ARROW_PADDING = 20;

export type TooltipProviderProps = ComponentProps<typeof BaseTooltip.Provider>;

/**
 * Shares the open delay of the tooltips inside it: once one tooltip has shown, its neighbours open
 * at once. Wrap a toolbar, or the whole app, in one.
 */
function Provider(props: TooltipProviderProps) {
  return <BaseTooltip.Provider {...props} />;
}

export type TooltipRootProps = ComponentProps<typeof BaseTooltip.Root>;

/** Groups one tooltip's parts and holds its open state (`open`/`defaultOpen`, `onOpenChange`). Renders no element. */
function Root(props: TooltipRootProps) {
  return <BaseTooltip.Root {...props} />;
}

export interface TooltipTriggerProps extends Omit<ComponentProps<typeof BaseTooltip.Trigger>, 'className'> {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The control the tooltip describes. It has no style of its own: render a fader-ui control through
 * it, `<Tooltip.Trigger render={<Button />}>`. Give the control its own accessible name; the tooltip
 * is a visual hint, which screen readers and touch screens do not get.
 */
function Trigger(props: TooltipTriggerProps) {
  return <BaseTooltip.Trigger {...props} />;
}

export type TooltipPortalProps = Omit<ComponentProps<typeof BaseTooltip.Portal>, 'className'> & {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
};

/** Moves the open tooltip to the end of `<body>` (or into `container`), out of any clipping or stacking parent. */
function Portal(props: TooltipPortalProps) {
  return <BaseTooltip.Portal {...props} />;
}

export interface TooltipPositionerProps extends Omit<ComponentProps<typeof BaseTooltip.Positioner>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * Places the popup next to its trigger, on the floating layer (`--fader-z-floating`), with the
 * `--fader-floating-gap` between them. `side` (default `top`) and `align` choose where; Base UI
 * flips it to the other side when there is no room. `sideOffset` adds to the gap.
 * In a right-to-left app, wrap it in Base UI's `DirectionProvider` so that `inline-start` and
 * `inline-end` sides and `start`/`end` alignment follow the reading direction.
 */
function Positioner({ className, arrowPadding = ARROW_PADDING, ...props }: TooltipPositionerProps) {
  // Base UI places logical sides by its direction context, but the portal leaves the DOM subtree
  // whose `dir` CSS reads. Carry a right-to-left context over, so the gap, the arrow and the text
  // follow the same direction as the placement. Without a provider, the page's own `dir` applies.
  const direction = useDirection();
  return (
    <BaseTooltip.Positioner
      dir={direction === 'rtl' ? 'rtl' : undefined}
      {...props}
      arrowPadding={arrowPadding}
      className={merge(styles.positioner, className)}
    />
  );
}

export interface TooltipPopupProps extends Omit<ComponentProps<typeof BaseTooltip.Popup>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The tooltip itself: a short line of caption text on floating glass. Long text wraps at
 * `--fader-tooltip-max-inline-size`. It fades and grows in, and fades out faster; under reduced
 * motion it appears and disappears at once.
 */
function Popup({ className, ...props }: TooltipPopupProps) {
  return <BaseTooltip.Popup {...props} className={merge(styles.popup, className)} />;
}

export interface TooltipArrowProps extends Omit<ComponentProps<typeof BaseTooltip.Arrow>, 'className' | 'children'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** An optional glass point on the popup's edge, aimed at the trigger. Put it inside `Tooltip.Popup`. */
function Arrow({ className, ...props }: TooltipArrowProps) {
  return <BaseTooltip.Arrow {...props} className={merge(styles.arrow, className)} />;
}

/**
 * A short visual hint that floats next to a control on hover or keyboard focus: caption text on
 * floating glass, with an optional arrow. Built on Base UI's Tooltip. Compose its parts:
 * `Tooltip.Root` > (`Tooltip.Trigger`, `Tooltip.Portal` > `Tooltip.Positioner` > `Tooltip.Popup` > `Tooltip.Arrow`?),
 * optionally inside a `Tooltip.Provider`. Keep essential information out of tooltips: touch and
 * screen reader users do not get them.
 */
export const Tooltip = { Provider, Root, Trigger, Portal, Positioner, Popup, Arrow };
