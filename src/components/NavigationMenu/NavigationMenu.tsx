import { useDirection } from '@base-ui/react/direction-provider';
import { NavigationMenu as BaseNavigationMenu } from '@base-ui/react/navigation-menu';
import { createContext, use, type ComponentProps, type ReactNode } from 'react';
import floating from '../_shared/floating.module.css';
import { Chevron } from '../Accordion/Chevron';
import styles from './NavigationMenu.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

/** Whether a link sits in a content panel (set by `NavigationMenu.Content`) rather than on the bar. */
const InContentContext = createContext(false);

/** The root's orientation, so that a vertical menu's popup opens beside the bar by default. */
const OrientationContext = createContext<'horizontal' | 'vertical'>('horizontal');

export interface NavigationMenuRootProps extends Omit<ComponentProps<typeof BaseNavigationMenu.Root>, 'className'> {
  /** Extra class names, appended after the root's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * Groups the menu's parts and holds which item is open (`value`/`defaultValue`, `onValueChange`; `null`
 * when none is). Renders a `<nav>`: name it with `aria-label` when the page has more than one.
 * `orientation="vertical"` stacks the bar in a column and opens the panels beside it. `delay` and
 * `closeDelay` (50 ms each) are how long the pointer rests on or leaves a trigger before its panel opens or closes.
 */
function Root({ className, orientation = 'horizontal', ...props }: NavigationMenuRootProps) {
  // The orientation and Base UI's direction context, for the CSS: a vertical menu's chevrons point
  // to the side Base UI opens the panels on.
  const direction = useDirection();
  return (
    <OrientationContext value={orientation}>
      <BaseNavigationMenu.Root
        {...props}
        orientation={orientation}
        data-orientation={orientation}
        data-direction={direction}
        className={merge(styles.root, className)}
      />
    </OrientationContext>
  );
}

export interface NavigationMenuListProps extends Omit<ComponentProps<typeof BaseNavigationMenu.List>, 'className'> {
  /** Extra class names, appended after the bar's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The bar: a glass surface pill (the panel corner when vertical) that holds the items in a row, as
 * `Menubar.Root` does. A `<ul>`; the arrow keys move between its triggers and links.
 */
function List({ className, ...props }: NavigationMenuListProps) {
  return <BaseNavigationMenu.List {...props} className={merge(styles.list, className)} />;
}

export interface NavigationMenuItemProps extends Omit<ComponentProps<typeof BaseNavigationMenu.Item>, 'className'> {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * One item of the bar, an `<li>`: either a `NavigationMenu.Trigger` with its `NavigationMenu.Content`,
 * or a single `NavigationMenu.Link`. Give it a `value` to open it from the root's `value`/`defaultValue`.
 */
function Item({ className, ...props }: NavigationMenuItemProps) {
  return <BaseNavigationMenu.Item {...props} className={merge(styles.item, className)} />;
}

export interface NavigationMenuTriggerProps extends Omit<ComponentProps<typeof BaseNavigationMenu.Trigger>, 'className'> {
  /** Extra class names, appended after the trigger's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The button that opens its item's panel, on hover or on press: a label on the bar in a ghost pill,
 * with a chevron at its end. While its panel is open it sits on a raised plate and the chevron turns.
 * Its text is its accessible name; the chevron is hidden from assistive technology. In a vertical
 * menu the chevron points to the inline end, the popup's default side: it does not follow another
 * `side` passed to `NavigationMenu.Popup`, nor a flip near the screen's edge.
 */
function Trigger({ className, children, ...props }: NavigationMenuTriggerProps) {
  return (
    <BaseNavigationMenu.Trigger {...props} className={merge(styles.trigger, className)}>
      {children}
      <BaseNavigationMenu.Icon className={styles.icon}>
        <Chevron className={styles.chevron} />
      </BaseNavigationMenu.Icon>
    </BaseNavigationMenu.Trigger>
  );
}

export type NavigationMenuContentColumns = 1 | 2;

export interface NavigationMenuContentProps extends Omit<ComponentProps<typeof BaseNavigationMenu.Content>, 'className'> {
  /** How many columns the panel's links are laid out in. */
  columns?: NavigationMenuContentColumns;
  /** Extra class names, appended after the panel's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * What an item's panel holds, usually `NavigationMenu.Link`s: Base UI moves it into `NavigationMenu.Popup`
 * while its item is open. The links are laid out in one column, or two with `columns={2}`; on a narrow
 * screen the panel never grows past the room beside its trigger. `keepMounted` keeps it in the page
 * while closed, for crawlers.
 */
function Content({ className, columns = 1, ...props }: NavigationMenuContentProps) {
  return (
    <InContentContext value={true}>
      <BaseNavigationMenu.Content {...props} data-columns={columns} className={merge(styles.content, className)} />
    </InContentContext>
  );
}

export interface NavigationMenuLinkProps extends Omit<ComponentProps<typeof BaseNavigationMenu.Link>, 'className'> {
  /**
   * A line under the label that says what the page holds, in muted text. Only in a panel; on the bar it is not shown.
   * It is part of the link's accessible name.
   */
  description?: ReactNode;
  /** Extra class names, appended after the link's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A link to a page (`href`). On the bar, it looks like a trigger without a chevron. In a panel it is a
 * row with its label and an optional `description`; the pointer or keyboard highlight gives it a raised
 * plate and a marker at its leading edge. `active` marks the current page: Base UI sets
 * `aria-current="page"`, and the link sits on a raised plate with a 3:1 edge. `closeOnClick` closes
 * the panel when it is followed (for client-side routing, where the page does not reload).
 */
function Link({ className, description, children, ...props }: NavigationMenuLinkProps) {
  const inContent = use(InContentContext);
  if (!inContent) {
    return (
      <BaseNavigationMenu.Link {...props} className={merge(styles.barLink, className)}>
        {children}
      </BaseNavigationMenu.Link>
    );
  }
  return (
    <BaseNavigationMenu.Link {...props} className={merge(styles.link, className)}>
      <span className={styles.linkLabel}>{children}</span>
      {description != null && <span className={styles.linkDescription}>{description}</span>}
    </BaseNavigationMenu.Link>
  );
}

type PositionerProps = ComponentProps<typeof BaseNavigationMenu.Positioner>;
type PortalProps = ComponentProps<typeof BaseNavigationMenu.Portal>;

/** The positioner's placement props, forwarded as they are (its element, class and style stay ours; there is no arrow). */
type NavigationMenuPlacementProps = Pick<
  PositionerProps,
  'disableAnchorTracking' | 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'collisionAvoidance' | 'collisionBoundary' | 'collisionPadding' | 'sticky' | 'positionMethod'
>;

export interface NavigationMenuPopupProps
  extends Omit<ComponentProps<typeof BaseNavigationMenu.Popup>, 'className' | 'children'>,
    NavigationMenuPlacementProps,
    Pick<PortalProps, 'container' | 'keepMounted'> {
  /** Which side of the trigger the panel opens on: `bottom` by default, `inline-end` in a vertical menu. */
  side?: PositionerProps['side'];
  /** How the panel lines up with its trigger along its side (default `start`). */
  align?: PositionerProps['align'];
  /** Extra class names, appended after the popup's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The floating glass that shows the open item's panel. Put one inside `NavigationMenu.Root`, after the
 * `NavigationMenu.List`; it has no children of its own. It moves to the end of `<body>` (or into
 * `container`), on the floating layer, and opens below the open trigger, lined up with its start edge
 * (beside it, at its inline end, in a vertical menu), with `--fader-floating-gap` between them. Moving to another trigger
 * slides it there, resizing it to the new panel, whose content fades in. It fades and grows in, and
 * fades out faster; under reduced motion every change is instant. It takes Base UI's positioner props
 * (`side`, `align`, `sideOffset`, `collisionPadding`…; `sideOffset` adds to the gap) and the portal's
 * `container` and `keepMounted`. In a right-to-left app, wrap the menu in Base UI's `DirectionProvider`.
 */
function Popup({
  disableAnchorTracking,
  side,
  align = 'start',
  sideOffset,
  alignOffset,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  sticky,
  positionMethod,
  container,
  keepMounted,
  className,
  ...props
}: NavigationMenuPopupProps) {
  // As in DropdownMenu: Base UI resolves logical sides with its direction context, so `data-direction`
  // tells the shared floating CSS which way it did, and a right-to-left context is carried over as `dir` in <body>.
  const direction = useDirection();
  const orientation = use(OrientationContext);
  return (
    <BaseNavigationMenu.Portal container={container} keepMounted={keepMounted}>
      <BaseNavigationMenu.Positioner
        dir={direction === 'rtl' ? 'rtl' : undefined}
        data-direction={direction}
        disableAnchorTracking={disableAnchorTracking}
        side={side ?? (orientation === 'vertical' ? 'inline-end' : 'bottom')}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        sticky={sticky}
        positionMethod={positionMethod}
        className={`${floating.positioner} ${styles.positioner}`}
      >
        <BaseNavigationMenu.Popup {...props} className={merge(`${floating.popup} ${styles.popup}`, className)}>
          <BaseNavigationMenu.Viewport className={styles.viewport} />
        </BaseNavigationMenu.Popup>
      </BaseNavigationMenu.Positioner>
    </BaseNavigationMenu.Portal>
  );
}

/**
 * Links to the sections of a site, as in its header: a glass surface pill of triggers and links, each
 * trigger opening a panel of links on floating glass. Built on Base UI's Navigation Menu, which opens the
 * panels on hover or press, handles the keyboard (arrow keys along the bar and in a panel, Escape),
 * moves focus and sets the ARIA attributes. Compose its parts:
 * `NavigationMenu.Root` > (`NavigationMenu.List` > `NavigationMenu.Item`… > (`NavigationMenu.Trigger`,
 * `NavigationMenu.Content` > `NavigationMenu.Link`…) or `NavigationMenu.Link`, `NavigationMenu.Popup`).
 */
export const NavigationMenu = { Root, List, Item, Trigger, Content, Link, Popup };
