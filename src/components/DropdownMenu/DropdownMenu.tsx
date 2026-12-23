import { useDirection } from '@base-ui/react/direction-provider';
import { Menu } from '@base-ui/react/menu';
import { createContext, use, type ComponentProps } from 'react';
import floating from '../_shared/floating.module.css';
import styles from './DropdownMenu.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

/**
 * How far, in CSS pixels, a submenu moves towards its start along the trigger, so that its first item
 * lines up with the item that opened it: the popup's padding and rim, `--fader-space-1` plus
 * `--fader-border-width-hairline` (0.3125rem) at the default root size. Base UI takes a number here,
 * not a CSS length.
 */
const SUBMENU_ALIGN_OFFSET = -5;

/** Whether a popup belongs to a submenu, set by `DropdownMenu.SubmenuRoot`. */
const SubmenuContext = createContext(false);

export type DropdownMenuRootProps = ComponentProps<typeof Menu.Root>;

/**
 * Groups one menu's parts and holds its open state (`open`/`defaultOpen`, `onOpenChange`). The menu
 * is `modal` by default: while it is open, the rest of the page does not take the pointer and focus
 * stays in it. Renders no element.
 */
function Root(props: DropdownMenuRootProps) {
  return <Menu.Root {...props} />;
}

export interface DropdownMenuTriggerProps extends Omit<ComponentProps<typeof Menu.Trigger>, 'className'> {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The button that opens and closes the menu. It has no style of its own: render a fader-ui control
 * through it, `<DropdownMenu.Trigger render={<Button />}>`. Base UI marks it `data-popup-open` while
 * its menu is open.
 */
function Trigger(props: DropdownMenuTriggerProps) {
  return <Menu.Trigger {...props} />;
}

type PositionerProps = ComponentProps<typeof Menu.Positioner>;
type PortalProps = ComponentProps<typeof Menu.Portal>;

/** The positioner's placement props, forwarded as they are (its element, class and style stay ours; there is no arrow). */
type DropdownMenuPlacementProps = Pick<
  PositionerProps,
  | 'disableAnchorTracking'
  | 'side'
  | 'align'
  | 'sideOffset'
  | 'alignOffset'
  | 'anchor'
  | 'collisionAvoidance'
  | 'collisionBoundary'
  | 'collisionPadding'
  | 'sticky'
  | 'positionMethod'
>;

export interface DropdownMenuPopupProps
  extends Omit<ComponentProps<typeof Menu.Popup>, 'className'>,
    DropdownMenuPlacementProps,
    Pick<PortalProps, 'container'> {
  /** How the menu lines up with its trigger along its side (default `start`). */
  align?: PositionerProps['align'];
  /** Extra class names, appended after the popup's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The menu itself, on floating glass. It moves to the end of `<body>` (or into `container`), on the
 * floating layer (`--fader-z-floating`). A menu opens below its trigger, lined up with its start
 * edge, with `--fader-floating-gap` between them; a submenu opens beside the item that opened it, its
 * first item level with that item. Base UI flips it when there is no room, and it scrolls when it is
 * taller than the room left in the viewport. It fades and grows in, and fades out faster; under
 * reduced motion it appears at once. Put the items in it, and use it inside a `DropdownMenu.SubmenuRoot`
 * for the submenu's own items.
 * It takes Base UI's positioner props (`side`, `align`, `sideOffset`, `collisionPadding`, `anchor`…;
 * `sideOffset` adds to the gap) and the portal's `container`; the rest go to the popup.
 * In a right-to-left app, wrap it in Base UI's `DirectionProvider` so that sides, alignment and
 * submenus follow the reading direction.
 */
function Popup({
  disableAnchorTracking,
  side,
  align = 'start',
  sideOffset,
  alignOffset,
  anchor,
  collisionAvoidance,
  collisionBoundary,
  collisionPadding,
  sticky,
  positionMethod,
  container,
  className,
  ...props
}: DropdownMenuPopupProps) {
  const nested = use(SubmenuContext);
  // As in Select: Base UI resolves logical sides with its direction context, so `data-direction`
  // tells the CSS which way it did (the gap follows it, and the submenu chevron points towards the
  // reading end), and a right-to-left context is carried over as `dir` in <body>.
  const direction = useDirection();
  return (
    <Menu.Portal container={container}>
      <Menu.Positioner
        dir={direction === 'rtl' ? 'rtl' : undefined}
        data-direction={direction}
        disableAnchorTracking={disableAnchorTracking}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset ?? (nested ? SUBMENU_ALIGN_OFFSET : undefined)}
        anchor={anchor}
        collisionAvoidance={collisionAvoidance}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        sticky={sticky}
        positionMethod={positionMethod}
        className={`${floating.positioner} ${styles.positioner}`}
      >
        <Menu.Popup {...props} className={merge(`${floating.popup} ${styles.popup}`, className)} />
      </Menu.Positioner>
    </Menu.Portal>
  );
}

export type DropdownMenuItemVariant = 'default' | 'destructive';

export interface DropdownMenuItemProps extends Omit<ComponentProps<typeof Menu.Item>, 'className'> {
  /** `destructive` prints the label in the danger text shade and highlights the row on a danger plate, for an action that deletes or discards. */
  variant?: DropdownMenuItemVariant;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * One action. Its children are its content (text, and an icon before it if you like). The
 * highlighted item (keyboard or pointer) sits on a raised glass plate with a short marker at its
 * leading edge. Choosing it closes the menu; `disabled` fades it and keeps it from being chosen.
 */
function Item({ variant = 'default', className, ...props }: DropdownMenuItemProps) {
  return <Menu.Item {...props} data-variant={variant} className={merge(styles.item, className)} />;
}

export interface DropdownMenuLinkItemProps extends Omit<ComponentProps<typeof Menu.LinkItem>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** An item that goes to another page: a link (`href`) drawn like `DropdownMenu.Item`. */
function LinkItem({ className, ...props }: DropdownMenuLinkItemProps) {
  return <Menu.LinkItem {...props} className={merge(styles.item, className)} />;
}

export interface DropdownMenuCheckboxItemProps extends Omit<ComponentProps<typeof Menu.CheckboxItem>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * An item that turns a setting on or off (`checked`/`defaultChecked`, `onCheckedChange`). When it is
 * on, it shows a check at its end. The menu stays open when it is chosen (`closeOnClick` changes that).
 */
function CheckboxItem({ className, children, ...props }: DropdownMenuCheckboxItemProps) {
  return (
    <Menu.CheckboxItem {...props} className={merge(styles.item, className)}>
      <span className={styles.label}>{children}</span>
      <Menu.CheckboxItemIndicator keepMounted className={styles.indicator}>
        {/* Check drawn for fader-ui (clean-room rule 17), the same mark as Select's and Checkbox's. */}
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Menu.CheckboxItemIndicator>
    </Menu.CheckboxItem>
  );
}

export interface DropdownMenuRadioGroupProps extends Omit<ComponentProps<typeof Menu.RadioGroup>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A set of `DropdownMenu.RadioItem`s of which one is chosen (`value`/`defaultValue`,
 * `onValueChange`). Name it with a `DropdownMenu.GroupLabel` inside it, or with `aria-label`.
 */
function RadioGroup({ className, ...props }: DropdownMenuRadioGroupProps) {
  return <Menu.RadioGroup {...props} className={merge(styles.group, className)} />;
}

export interface DropdownMenuRadioItemProps extends Omit<ComponentProps<typeof Menu.RadioItem>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * One choice in a `DropdownMenu.RadioGroup`, for its `value`. The chosen one shows a dot at its end.
 * The menu stays open when it is chosen (`closeOnClick` changes that).
 */
function RadioItem({ className, children, ...props }: DropdownMenuRadioItemProps) {
  return (
    <Menu.RadioItem {...props} className={merge(styles.item, className)}>
      <span className={styles.label}>{children}</span>
      <Menu.RadioItemIndicator keepMounted className={styles.indicator}>
        {/* Dot drawn for fader-ui (clean-room rule 17). */}
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="4" fill="currentColor" />
        </svg>
      </Menu.RadioItemIndicator>
    </Menu.RadioItem>
  );
}

export interface DropdownMenuGroupProps extends Omit<ComponentProps<typeof Menu.Group>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A set of related items under a `DropdownMenu.GroupLabel`, which names the group for screen readers. */
function Group({ className, ...props }: DropdownMenuGroupProps) {
  return <Menu.Group {...props} className={merge(styles.group, className)} />;
}

export interface DropdownMenuGroupLabelProps extends Omit<ComponentProps<typeof Menu.GroupLabel>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The heading of a group or radio group, in muted caption type. It cannot be highlighted or chosen. */
function GroupLabel({ className, ...props }: DropdownMenuGroupLabelProps) {
  return <Menu.GroupLabel {...props} className={merge(styles.groupLabel, className)} />;
}

export interface DropdownMenuSeparatorProps extends Omit<ComponentProps<typeof Menu.Separator>, 'className' | 'orientation'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A hairline between items or groups. */
function Separator({ className, ...props }: DropdownMenuSeparatorProps) {
  return <Menu.Separator {...props} className={merge(styles.separator, className)} />;
}

export type DropdownMenuSubmenuRootProps = ComponentProps<typeof Menu.SubmenuRoot>;

/**
 * Groups a submenu's parts, inside a menu's popup: a `DropdownMenu.SubmenuTrigger` and the
 * submenu's own `DropdownMenu.Popup`. Holds the submenu's open state. Renders no element.
 */
function SubmenuRoot(props: DropdownMenuSubmenuRootProps) {
  return (
    <SubmenuContext value={true}>
      <Menu.SubmenuRoot {...props} />
    </SubmenuContext>
  );
}

export interface DropdownMenuSubmenuTriggerProps extends Omit<ComponentProps<typeof Menu.SubmenuTrigger>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The item that opens a submenu, on hover, on press or with the arrow key towards the reading end.
 * It shows a chevron at its end that points towards the reading end, where the submenu opens unless
 * there is no room there, and keeps its plate (without the marker) while its submenu is open.
 */
function SubmenuTrigger({ className, children, ...props }: DropdownMenuSubmenuTriggerProps) {
  return (
    <Menu.SubmenuTrigger {...props} className={merge(styles.item, className)}>
      <span className={styles.label}>{children}</span>
      {/* Chevron drawn for fader-ui (clean-room rule 17), Select's turned a quarter. */}
      <svg className={styles.chevron} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Menu.SubmenuTrigger>
  );
}

/**
 * A list of actions that opens from a button, on floating glass. Built on Base UI's Menu, which
 * handles the keyboard (arrow keys, type-ahead, Escape), moves focus into the menu and back to the
 * trigger, and sets the ARIA roles. Compose its parts:
 * `DropdownMenu.Root` > (`DropdownMenu.Trigger`, `DropdownMenu.Popup` > (`DropdownMenu.Item`,
 * `DropdownMenu.LinkItem`, `DropdownMenu.CheckboxItem`, `DropdownMenu.RadioGroup` >
 * `DropdownMenu.RadioItem`…, `DropdownMenu.Group` > (`DropdownMenu.GroupLabel`, items…),
 * `DropdownMenu.Separator`, `DropdownMenu.SubmenuRoot` > (`DropdownMenu.SubmenuTrigger`,
 * `DropdownMenu.Popup` > items…))).
 */
export const DropdownMenu = {
  Root,
  Trigger,
  Popup,
  Item,
  LinkItem,
  CheckboxItem,
  RadioGroup,
  RadioItem,
  Group,
  GroupLabel,
  Separator,
  SubmenuRoot,
  SubmenuTrigger,
};
