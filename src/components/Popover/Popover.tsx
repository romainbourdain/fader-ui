import { useDirection } from '@base-ui/react/direction-provider';
import { Popover as BasePopover } from '@base-ui/react/popover';
import { useRef, type ComponentProps } from 'react';
import floating from '../_shared/floating.module.css';
import styles from './Popover.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

/**
 * How close, in CSS pixels, the arrow may come to the popup's ends: `--fader-radius-panel` (1.25rem)
 * at the default root size, because Base UI takes a number here, not a CSS length. It keeps the arrow
 * off the popup's rounded corners.
 */
const ARROW_PADDING = 20;

export type PopoverRootProps = ComponentProps<typeof BasePopover.Root>;

/**
 * Groups one popover's parts and holds its open state (`open`/`defaultOpen`, `onOpenChange`) and
 * whether it is `modal`. Renders no element.
 */
function Root(props: PopoverRootProps) {
  return <BasePopover.Root {...props} />;
}

export interface PopoverTriggerProps extends Omit<ComponentProps<typeof BasePopover.Trigger>, 'className'> {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The button that opens and closes the popover. It has no style of its own: render a fader-ui
 * control through it, `<Popover.Trigger render={<Button />}>`. Base UI marks it `data-popup-open`
 * while its popover is open.
 */
function Trigger(props: PopoverTriggerProps) {
  return <BasePopover.Trigger {...props} />;
}

export type PopoverPortalProps = Omit<ComponentProps<typeof BasePopover.Portal>, 'className'> & {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
};

/** Moves the open popover to the end of `<body>` (or into `container`), out of any clipping or stacking parent. */
function Portal(props: PopoverPortalProps) {
  return <BasePopover.Portal {...props} />;
}

export interface PopoverPositionerProps extends Omit<ComponentProps<typeof BasePopover.Positioner>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * Places the popup next to its trigger, on the floating layer (`--fader-z-floating`), with the
 * `--fader-floating-gap` between them. `side` (default `bottom`) and `align` choose where; Base UI
 * flips it to the other side when there is no room. `sideOffset` adds to the gap.
 * In a right-to-left app, wrap it in `DirectionProvider` so that `inline-start` and
 * `inline-end` sides and `start`/`end` alignment follow the reading direction; without it, Base UI reads `inline-start` as left.
 */
function Positioner({ className, arrowPadding = ARROW_PADDING, ...props }: PopoverPositionerProps) {
  // Base UI resolves logical sides with its direction context, not with the `dir` the CSS reads, and
  // the portal leaves the subtree anyway. `data-direction` tells the CSS which way Base UI resolved
  // them, so the gap and the arrow follow the placement. A right-to-left context is also carried
  // over as `dir`, so the content reads that way in <body>; without a provider the page's `dir` applies.
  const direction = useDirection();
  return (
    <BasePopover.Positioner
      dir={direction === 'rtl' ? 'rtl' : undefined}
      {...props}
      data-direction={direction}
      arrowPadding={arrowPadding}
      className={merge(`${floating.positioner} ${styles.positioner}`, className)}
    />
  );
}

export interface PopoverPopupProps extends Omit<ComponentProps<typeof BasePopover.Popup>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The popover itself: a panel of floating glass. It grows up to `--fader-popover-max-inline-size`
 * wide, and never past the room next to the trigger. Its children sit in a box inside it,
 * `fader-popover-content`, that stacks them with a small gap, holds the padding and scrolls when
 * they are taller than the popup may grow; `className` styles the panel, not that box. It fades and
 * grows in, and fades out faster; under reduced motion it appears and disappears at once. Name it
 * with `Popover.Title` (or `aria-label`).
 */
function Popup({ className, children, onFocus, ...props }: PopoverPopupProps) {
  const content = useRef<HTMLDivElement>(null);
  return (
    <BasePopover.Popup
      {...props}
      // Base UI focuses the popup itself when nothing inside can take focus. The box that scrolls is
      // inside it, and the keyboard scrolls the focused element, so hand focus on to that box.
      onFocus={(event) => {
        onFocus?.(event);
        if (event.target === event.currentTarget) content.current?.focus({ preventScroll: true });
      }}
      className={merge(`${floating.popup} ${styles.popup}`, className)}
    >
      <div ref={content} tabIndex={-1} className={styles.content}>
        {children}
      </div>
    </BasePopover.Popup>
  );
}

export interface PopoverArrowProps extends Omit<ComponentProps<typeof BasePopover.Arrow>, 'className' | 'children'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** An optional glass point on the popup's edge, aimed at the trigger. Put it inside `Popover.Popup`. */
function Arrow({ className, ...props }: PopoverArrowProps) {
  return <BasePopover.Arrow {...props} className={merge(`${floating.arrow} ${styles.arrow}`, className)} />;
}

export interface PopoverTitleProps extends Omit<ComponentProps<typeof BasePopover.Title>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The popover's heading, in the glass title weight (medium) at body size. It names the popup. Renders an `<h2>`; change the level with `render`. */
function Title({ className, ...props }: PopoverTitleProps) {
  return <BasePopover.Title {...props} className={merge(styles.title, className)} />;
}

export interface PopoverDescriptionProps extends Omit<ComponentProps<typeof BasePopover.Description>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A line or two of muted text under the title. It describes the popup. Renders a `<p>`. */
function Description({ className, ...props }: PopoverDescriptionProps) {
  return <BasePopover.Description {...props} className={merge(styles.description, className)} />;
}

export interface PopoverCloseProps extends Omit<ComponentProps<typeof BasePopover.Close>, 'className'> {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A button inside the popup that closes it. It has no style of its own: render a fader-ui button
 * through it, `<Popover.Close render={<Button variant="ghost" />}>`. A `modal` popover traps focus
 * only when it contains one.
 */
function Close(props: PopoverCloseProps) {
  return <BasePopover.Close {...props} />;
}

/**
 * A panel of floating glass that opens next to its trigger on press, for a few controls or a short
 * explanation that should not leave the page. Built on Base UI's Popover, which moves focus into it,
 * closes it on Escape or an outside press, and returns focus to the trigger. Compose its parts:
 * `Popover.Root` > (`Popover.Trigger`, `Popover.Portal` > `Popover.Positioner` > `Popover.Popup` >
 * (`Popover.Arrow`?, `Popover.Title`, `Popover.Description`, content, `Popover.Close`?)).
 */
export const Popover = { Root, Trigger, Portal, Positioner, Popup, Arrow, Title, Description, Close };
