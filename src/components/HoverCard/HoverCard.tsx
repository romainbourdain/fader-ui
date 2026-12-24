import { useDirection } from '@base-ui/react/direction-provider';
import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card';
import type { ComponentProps } from 'react';
import floating from '../_shared/floating.module.css';
import styles from './HoverCard.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

/**
 * How close, in CSS pixels, the arrow may come to the popup's ends: `--fader-radius-panel` (1.25rem)
 * at the default root size, because Base UI takes a number here, not a CSS length. It keeps the arrow
 * off the popup's rounded corners.
 */
const ARROW_PADDING = 20;

export type HoverCardRootProps = ComponentProps<typeof BasePreviewCard.Root>;

/**
 * Groups one hover card's parts and holds its open state (`open`/`defaultOpen`, `onOpenChange`).
 * Renders no element.
 */
function Root(props: HoverCardRootProps) {
  return <BasePreviewCard.Root {...props} />;
}

export interface HoverCardTriggerProps extends Omit<ComponentProps<typeof BasePreviewCard.Trigger>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The link whose card shows on hover: an `<a>` in the lilac text shade, underlined. Give it an
 * `href` to the page the card previews. The card opens after the pointer rests on the link for
 * `delay` milliseconds (600 by default) or after the link has had keyboard focus as long, and closes
 * `closeDelay` milliseconds (300) after the pointer leaves both. The underline thickens under the
 * pointer and while its card is open (Base UI marks it `data-popup-open`). Use it in text on the
 * canvas or on glass: the lilac text shade does not reach 4.5:1 on instrument faces (a module card).
 */
function Trigger({ className, ...props }: HoverCardTriggerProps) {
  return <BasePreviewCard.Trigger {...props} className={merge(styles.trigger, className)} />;
}

export type HoverCardPortalProps = Omit<ComponentProps<typeof BasePreviewCard.Portal>, 'className'> & {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
};

/** Moves the open card to the end of `<body>` (or into `container`), out of any clipping or stacking parent. */
function Portal(props: HoverCardPortalProps) {
  return <BasePreviewCard.Portal {...props} />;
}

export interface HoverCardPositionerProps extends Omit<ComponentProps<typeof BasePreviewCard.Positioner>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * Places the card next to its link, on the floating layer (`--fader-z-floating`), with the
 * `--fader-floating-gap` between them. `side` (default `bottom`) and `align` choose where; Base UI
 * flips it to the other side when there is no room. `sideOffset` adds to the gap.
 * In a right-to-left app, wrap it in Base UI's `DirectionProvider` so that `inline-start` and
 * `inline-end` sides and `start`/`end` alignment follow the reading direction; without it, Base UI reads `inline-start` as left.
 */
function Positioner({ className, arrowPadding = ARROW_PADDING, ...props }: HoverCardPositionerProps) {
  // Base UI resolves logical sides with its direction context, not with the `dir` the CSS reads, and
  // the portal leaves the subtree anyway. `data-direction` tells the CSS which way Base UI resolved
  // them, so the gap and the arrow follow the placement. A right-to-left context is also carried
  // over as `dir`, so the content reads that way in <body>; without a provider the page's `dir` applies.
  const direction = useDirection();
  return (
    <BasePreviewCard.Positioner
      dir={direction === 'rtl' ? 'rtl' : undefined}
      {...props}
      data-direction={direction}
      arrowPadding={arrowPadding}
      className={merge(`${floating.positioner} ${styles.positioner}`, className)}
    />
  );
}

export interface HoverCardPopupProps extends Omit<ComponentProps<typeof BasePreviewCard.Popup>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The card itself: a preview on floating glass. It grows up to `--fader-hover-card-max-inline-size`
 * wide, and never past the room next to the link. Its children sit in a box inside it,
 * `fader-hovercard-content`, that stacks them with a small gap and holds the padding; when they are
 * taller than the room, that box scrolls under the pointer's wheel (the keyboard cannot reach it).
 * `className` styles the card, not that box. It fades and grows in, and fades out faster; under
 * reduced motion it appears and disappears at once.
 */
function Popup({ className, children, ...props }: HoverCardPopupProps) {
  return (
    <BasePreviewCard.Popup {...props} className={merge(`${floating.popup} ${styles.popup}`, className)}>
      <div className={styles.content}>{children}</div>
    </BasePreviewCard.Popup>
  );
}

export interface HoverCardArrowProps extends Omit<ComponentProps<typeof BasePreviewCard.Arrow>, 'className' | 'children'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** An optional glass point on the card's edge, aimed at the link. Put it inside `HoverCard.Popup`. */
function Arrow({ className, ...props }: HoverCardArrowProps) {
  return <BasePreviewCard.Arrow {...props} className={merge(`${floating.arrow} ${styles.arrow}`, className)} />;
}

/**
 * A preview of what a link leads to (a person, a page, a track), on floating glass, shown while the
 * pointer rests on the link or the link has keyboard focus. Built on Base UI's Preview Card. The card
 * is a visual extra for sighted pointer and keyboard users: touch screens and screen readers do not
 * get it, and nothing inside it can be reached with the keyboard, so put nothing there that the
 * linked page does not also show. Compose its parts: `HoverCard.Root` > (`HoverCard.Trigger`,
 * `HoverCard.Portal` > `HoverCard.Positioner` > `HoverCard.Popup` > (`HoverCard.Arrow`?, content)).
 */
export const HoverCard = { Root, Trigger, Portal, Positioner, Popup, Arrow };
