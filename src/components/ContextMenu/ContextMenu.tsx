import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu';
import type { ComponentProps } from 'react';
import {
  DropdownMenu,
  type DropdownMenuCheckboxItemProps,
  type DropdownMenuGroupLabelProps,
  type DropdownMenuGroupProps,
  type DropdownMenuItemProps,
  type DropdownMenuItemVariant,
  type DropdownMenuLinkItemProps,
  type DropdownMenuPopupProps,
  type DropdownMenuRadioGroupProps,
  type DropdownMenuRadioItemProps,
  type DropdownMenuSeparatorProps,
  type DropdownMenuSubmenuRootProps,
  type DropdownMenuSubmenuTriggerProps,
} from '../DropdownMenu';
import styles from './ContextMenu.module.css';

// Base UI's context menu differs from its menu only by its Root, which opens the menu at the point
// where it was asked for, and its Trigger, an area that asks for it (right click, long press, or the
// `contextmenu` event a browser fires from the keyboard). Its portal and positioner are the menu's
// own, reading the context menu's root, and every other part is the menu's. So the popup and items
// below are DropdownMenu's own parts, styles, submenu alignment and direction handling included;
// only their documentation differs, as AlertDialog's parts are Dialog's.

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export type ContextMenuRootProps = ComponentProps<typeof BaseContextMenu.Root>;

/**
 * Groups one context menu's parts and holds its open state (`open`/`defaultOpen`, `onOpenChange`).
 * `disabled` keeps the area from opening it, and leaves the browser's own menu there. Renders no element.
 */
function Root(props: ContextMenuRootProps) {
  return <BaseContextMenu.Root {...props} />;
}

export interface ContextMenuTriggerProps extends Omit<ComponentProps<typeof BaseContextMenu.Trigger>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The area that opens the menu: a right click, a long press on a touch screen, or, while focus is in
 * the area, the keys a browser maps to the `contextmenu` event (Shift+F10 or the context-menu key in
 * most browsers on Windows and Linux). It renders a `<div>` (`render` changes the element) and draws
 * nothing but a focus ring: style the area yourself. To reach it from the keyboard, put a control in
 * it or give it `tabIndex={0}`; it then shows the two-tone ring, which takes its `box-shadow`.
 * Base UI marks it `data-popup-open` while its menu is open.
 */
function Trigger({ className, ...props }: ContextMenuTriggerProps) {
  return <BaseContextMenu.Trigger {...props} className={merge(styles.trigger, className)} />;
}

/** DropdownMenu's popup props, less `positionMethod`: a context menu is always positioned `fixed`. */
export type ContextMenuPopupProps = Omit<DropdownMenuPopupProps, 'positionMethod'>;

/**
 * The menu itself, on DropdownMenu's floating glass (its `fader-dropdown-menu-*` class names). It
 * moves to the end of `<body>` (or into `container`), on the floating layer. A context menu opens at
 * the point where it was asked for, with its top start corner just below and after it, and Base UI
 * flips and shifts it to stay in the viewport; a submenu opens beside the item that opened it, its
 * first item level with that item. It scrolls when it is taller than the room left in the viewport.
 * It fades and grows in, and fades out faster; under reduced motion it appears at once. Put the
 * items in it, and use it inside a `ContextMenu.SubmenuRoot` for the submenu's own items.
 * It takes Base UI's positioner props (`side`, `align`, `sideOffset`, `collisionPadding`, `anchor`…)
 * and the portal's `container`; the rest go to the popup. `sideOffset` adds to the gap. Base UI's
 * small offsets that keep the corner on the point apply only without `side` and with an `align`
 * other than `center`: set either and the menu sits by those props instead.
 * In a right-to-left app, wrap it in Base UI's `DirectionProvider` so that sides, alignment and
 * submenus follow the reading direction.
 */
function Popup(props: ContextMenuPopupProps) {
  return <DropdownMenu.Popup {...props} />;
}

export type ContextMenuItemVariant = DropdownMenuItemVariant;
export type ContextMenuItemProps = DropdownMenuItemProps;

/**
 * One action. Its children are its content (text, and an icon before it if you like). The
 * highlighted item (keyboard or pointer) sits on a raised glass plate with a short marker at its
 * leading edge. Choosing it closes the menu; `disabled` fades it and keeps it from being chosen.
 * `variant="destructive"` prints it in the danger text shade and highlights it on a danger plate.
 */
function Item(props: ContextMenuItemProps) {
  return <DropdownMenu.Item {...props} />;
}

export type ContextMenuLinkItemProps = DropdownMenuLinkItemProps;

/** An item that goes to another page: a link (`href`) drawn like `ContextMenu.Item`. */
function LinkItem(props: ContextMenuLinkItemProps) {
  return <DropdownMenu.LinkItem {...props} />;
}

export type ContextMenuCheckboxItemProps = DropdownMenuCheckboxItemProps;

/**
 * An item that turns a setting on or off (`checked`/`defaultChecked`, `onCheckedChange`). When it is
 * on, it shows a check at its end. The menu stays open when it is chosen (`closeOnClick` changes that).
 */
function CheckboxItem(props: ContextMenuCheckboxItemProps) {
  return <DropdownMenu.CheckboxItem {...props} />;
}

export type ContextMenuRadioGroupProps = DropdownMenuRadioGroupProps;

/**
 * A set of `ContextMenu.RadioItem`s of which one is chosen (`value`/`defaultValue`,
 * `onValueChange`). Name it with a `ContextMenu.GroupLabel` inside it, or with `aria-label`.
 */
function RadioGroup(props: ContextMenuRadioGroupProps) {
  return <DropdownMenu.RadioGroup {...props} />;
}

export type ContextMenuRadioItemProps = DropdownMenuRadioItemProps;

/**
 * One choice in a `ContextMenu.RadioGroup`, for its `value`. The chosen one shows a dot at its end.
 * The menu stays open when it is chosen (`closeOnClick` changes that).
 */
function RadioItem(props: ContextMenuRadioItemProps) {
  return <DropdownMenu.RadioItem {...props} />;
}

export type ContextMenuGroupProps = DropdownMenuGroupProps;

/** A set of related items under a `ContextMenu.GroupLabel`, which names the group for screen readers. */
function Group(props: ContextMenuGroupProps) {
  return <DropdownMenu.Group {...props} />;
}

export type ContextMenuGroupLabelProps = DropdownMenuGroupLabelProps;

/** The heading of a group or radio group, in muted caption type. It cannot be highlighted or chosen. */
function GroupLabel(props: ContextMenuGroupLabelProps) {
  return <DropdownMenu.GroupLabel {...props} />;
}

export type ContextMenuSeparatorProps = DropdownMenuSeparatorProps;

/** A hairline between items or groups. */
function Separator(props: ContextMenuSeparatorProps) {
  return <DropdownMenu.Separator {...props} />;
}

export type ContextMenuSubmenuRootProps = DropdownMenuSubmenuRootProps;

/**
 * Groups a submenu's parts, inside a menu's popup: a `ContextMenu.SubmenuTrigger` and the
 * submenu's own `ContextMenu.Popup`. Holds the submenu's open state. Renders no element.
 */
function SubmenuRoot(props: ContextMenuSubmenuRootProps) {
  return <DropdownMenu.SubmenuRoot {...props} />;
}

export type ContextMenuSubmenuTriggerProps = DropdownMenuSubmenuTriggerProps;

/**
 * The item that opens a submenu, on hover, on press or with the arrow key towards the reading end.
 * It shows a chevron at its end that points towards the reading end, and keeps its plate (without
 * the marker) while its submenu is open.
 */
function SubmenuTrigger(props: ContextMenuSubmenuTriggerProps) {
  return <DropdownMenu.SubmenuTrigger {...props} />;
}

/**
 * A list of actions that opens where the user right-clicks or long-presses an area, on floating
 * glass. It looks like DropdownMenu and has the same items; only the way it opens differs. Built on
 * Base UI's ContextMenu, which handles the keyboard in the menu (arrow keys, type-ahead, Escape),
 * moves focus into it and sets the ARIA roles. A context menu is hidden until asked for: give each
 * of its actions another way in too (a button, a `DropdownMenu`, a shortcut). Compose its parts:
 * `ContextMenu.Root` > (`ContextMenu.Trigger`, `ContextMenu.Popup` > (`ContextMenu.Item`,
 * `ContextMenu.LinkItem`, `ContextMenu.CheckboxItem`, `ContextMenu.RadioGroup` >
 * `ContextMenu.RadioItem`…, `ContextMenu.Group` > (`ContextMenu.GroupLabel`, items…),
 * `ContextMenu.Separator`, `ContextMenu.SubmenuRoot` > (`ContextMenu.SubmenuTrigger`,
 * `ContextMenu.Popup` > items…))).
 */
export const ContextMenu = {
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
