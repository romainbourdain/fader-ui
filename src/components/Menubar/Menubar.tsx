import { Menu } from '@base-ui/react/menu';
import { Menubar as BaseMenubar } from '@base-ui/react/menubar';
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
  type DropdownMenuRootProps,
  type DropdownMenuSeparatorProps,
  type DropdownMenuSubmenuRootProps,
  type DropdownMenuSubmenuTriggerProps,
} from '../DropdownMenu';
import styles from './Menubar.module.css';

// In Base UI, a menubar is a `Menubar` around ordinary menus: a `Menu.Trigger` inside it becomes one of
// the bar's items, and the menus' popups and items are the same parts as a dropdown menu's. So only the
// bar and its triggers are drawn here; every other part is DropdownMenu's own, styles and direction
// handling included, and only its documentation differs.

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export interface MenubarRootProps extends Omit<ComponentProps<typeof BaseMenubar>, 'className'> {
  /** Extra class names, appended after the bar's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The bar: a glass surface pill that holds the menus' triggers in a row (a column with
 * `orientation="vertical"`, where it takes the panel corner). Name it with `aria-label` when the page
 * has more than one. `disabled` turns off every menu; `modal` (the default) keeps the rest of the page
 * from taking the pointer while a menu is open.
 */
function Root({ className, ...props }: MenubarRootProps) {
  return <BaseMenubar {...props} className={merge(styles.root, className)} />;
}

export type MenubarMenuProps = DropdownMenuRootProps;

/**
 * Groups one menu's parts, a `Menubar.Trigger` and its `Menubar.Popup`, and holds its open state
 * (`open`/`defaultOpen`, `onOpenChange`). `disabled` keeps its trigger from opening it. Renders no element.
 */
function MenuRoot(props: MenubarMenuProps) {
  return <DropdownMenu.Root {...props} />;
}

export interface MenubarTriggerProps extends Omit<ComponentProps<typeof Menu.Trigger>, 'className'> {
  /** Extra class names, appended after the trigger's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * One item of the bar, which opens its menu: a label on the bar, in a pill. While its menu is open it
 * sits on a raised plate with an edge. The arrow keys move between the triggers; while a menu is open,
 * moving to another trigger (by keyboard or pointer) opens that one's menu instead.
 */
function Trigger({ className, ...props }: MenubarTriggerProps) {
  return <Menu.Trigger {...props} className={merge(styles.trigger, className)} />;
}

export type MenubarPopupProps = DropdownMenuPopupProps;

/**
 * A menu, on DropdownMenu's floating glass. It opens below its trigger, lined up with its start edge
 * (beside it in a vertical bar); a submenu opens beside the item that opened it. It takes Base UI's
 * positioner props (`side`, `align`, `sideOffset`, `collisionPadding`…) and the portal's `container`.
 * In a right-to-left app, wrap the bar in Base UI's `DirectionProvider`.
 */
function Popup(props: MenubarPopupProps) {
  return <DropdownMenu.Popup {...props} />;
}

export type MenubarItemVariant = DropdownMenuItemVariant;

export type MenubarItemProps = DropdownMenuItemProps;

/** One action, as `DropdownMenu.Item`. Choosing it closes the menu; `variant="destructive"` is for one that deletes or discards. */
function Item(props: MenubarItemProps) {
  return <DropdownMenu.Item {...props} />;
}

export type MenubarLinkItemProps = DropdownMenuLinkItemProps;

/** An item that goes to another page: a link (`href`) drawn like `Menubar.Item`. */
function LinkItem(props: MenubarLinkItemProps) {
  return <DropdownMenu.LinkItem {...props} />;
}

export type MenubarCheckboxItemProps = DropdownMenuCheckboxItemProps;

/** An item that turns a setting on or off (`checked`/`defaultChecked`), with a check at its end when on. */
function CheckboxItem(props: MenubarCheckboxItemProps) {
  return <DropdownMenu.CheckboxItem {...props} />;
}

export type MenubarRadioGroupProps = DropdownMenuRadioGroupProps;

/** A set of `Menubar.RadioItem`s of which one is chosen (`value`/`defaultValue`). Name it with a `Menubar.GroupLabel` inside it. */
function RadioGroup(props: MenubarRadioGroupProps) {
  return <DropdownMenu.RadioGroup {...props} />;
}

export type MenubarRadioItemProps = DropdownMenuRadioItemProps;

/** One choice in a `Menubar.RadioGroup`, for its `value`, with a dot at its end when chosen. */
function RadioItem(props: MenubarRadioItemProps) {
  return <DropdownMenu.RadioItem {...props} />;
}

export type MenubarGroupProps = DropdownMenuGroupProps;

/** A set of related items under a `Menubar.GroupLabel`. */
function Group(props: MenubarGroupProps) {
  return <DropdownMenu.Group {...props} />;
}

export type MenubarGroupLabelProps = DropdownMenuGroupLabelProps;

/** The heading of a group or radio group, in muted caption type. */
function GroupLabel(props: MenubarGroupLabelProps) {
  return <DropdownMenu.GroupLabel {...props} />;
}

export type MenubarSeparatorProps = DropdownMenuSeparatorProps;

/** A hairline between items or groups. */
function Separator(props: MenubarSeparatorProps) {
  return <DropdownMenu.Separator {...props} />;
}

export type MenubarSubmenuRootProps = DropdownMenuSubmenuRootProps;

/** Groups a submenu's parts inside a menu: a `Menubar.SubmenuTrigger` and the submenu's own `Menubar.Popup`. Renders no element. */
function SubmenuRoot(props: MenubarSubmenuRootProps) {
  return <DropdownMenu.SubmenuRoot {...props} />;
}

export type MenubarSubmenuTriggerProps = DropdownMenuSubmenuTriggerProps;

/** The item that opens a submenu, with a chevron at its end that points where the submenu opens. */
function SubmenuTrigger(props: MenubarSubmenuTriggerProps) {
  return <DropdownMenu.SubmenuTrigger {...props} />;
}

/**
 * A row of menus that stays on screen, as at the top of a desktop application: a glass surface pill
 * holding triggers, each opening a list of actions on floating glass. Built on Base UI's Menubar and
 * Menu, which handle the keyboard (arrow keys along the bar and in the menus, type-ahead, Escape),
 * move focus and set the ARIA roles. Compose its parts:
 * `Menubar.Root` > `Menubar.Menu`… > (`Menubar.Trigger`, `Menubar.Popup` > (`Menubar.Item`,
 * `Menubar.LinkItem`, `Menubar.CheckboxItem`, `Menubar.RadioGroup` > `Menubar.RadioItem`…,
 * `Menubar.Group` > (`Menubar.GroupLabel`, items…), `Menubar.Separator`, `Menubar.SubmenuRoot` >
 * (`Menubar.SubmenuTrigger`, `Menubar.Popup` > items…))).
 */
export const Menubar = {
  Root,
  Menu: MenuRoot,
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
