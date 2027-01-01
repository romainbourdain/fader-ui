import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import type { ComponentProps } from 'react';
import styles from './Tabs.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export interface TabsRootProps extends Omit<ComponentProps<typeof BaseTabs.Root>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * Holds the active tab (`value`/`defaultValue`, `onValueChange`) and lays out the list and its panels:
 * the list above the panels, or beside them with `orientation="vertical"`.
 */
function Root({ className, ...props }: TabsRootProps) {
  return <BaseTabs.Root {...props} className={merge(styles.root, className)} />;
}

export interface TabsListProps extends Omit<ComponentProps<typeof BaseTabs.List>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The tabs as a row of labels, with no bed and no plate. The active tab is in the text tone, the others in
 * the muted tone, and an underline in the text colour marks the active one; in a vertical list it is a bar
 * along the tab's leading edge. It slides to the tab that becomes active; the list draws it itself, so
 * there is no indicator part to add. Arrow keys move the focus between the tabs, and Enter or Space
 * activates the focused one (`activateOnFocus` activates it as soon as it is focused). Give the list a
 * name with `aria-label` or `aria-labelledby` when the page has more than one.
 */
function List({ className, children, ...props }: TabsListProps) {
  return (
    <BaseTabs.List {...props} className={merge(styles.list, className)}>
      <BaseTabs.Indicator className={styles.indicator} />
      {children}
    </BaseTabs.List>
  );
}

export interface TabsTabProps extends Omit<ComponentProps<typeof BaseTabs.Tab>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** One tab. Its `value` matches the `value` of its `Tabs.Panel`. */
function Tab({ className, ...props }: TabsTabProps) {
  return <BaseTabs.Tab {...props} className={merge(styles.tab, className)} />;
}

export interface TabsPanelProps extends Omit<ComponentProps<typeof BaseTabs.Panel>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The content shown while the tab with the same `value` is active. It has no surface of its own: put
 * the content (a card, a form) inside it. It can take keyboard focus, and shows the focus ring then.
 * Beside a vertical list it starts at the top of the list, level with the first tab's box: a card lines up
 * with it as it is, and bare text sits a little above the first tab's label unless you offset it.
 */
function Panel({ className, ...props }: TabsPanelProps) {
  return <BaseTabs.Panel {...props} className={merge(styles.panel, className)} />;
}

/**
 * Tabs: a row (or column) of text tabs, each showing its own panel; the active one is underlined. Built on
 * Base UI's Tabs. Compose its parts: `Tabs.Root` > (`Tabs.List` > `Tabs.Tab`…, `Tabs.Panel`…).
 */
export const Tabs = { Root, List, Tab, Panel };
