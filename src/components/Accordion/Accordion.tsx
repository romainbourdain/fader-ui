import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import type { ComponentProps, RefAttributes } from 'react';
import styles from './Accordion.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export interface AccordionRootProps<Value = unknown>
  extends Omit<BaseAccordion.Root.Props<Value>, 'className' | 'orientation' | 'loopFocus'>, RefAttributes<HTMLDivElement> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * Groups the items and holds which are open: `value`/`defaultValue` list the open items' values.
 * One item is open at a time, or several with `multiple`. `disabled` locks every item.
 */
function Root<Value>({ className, ...props }: AccordionRootProps<Value>) {
  return <BaseAccordion.Root<Value> {...props} className={merge(styles.root, className)} />;
}

export interface AccordionItemProps extends Omit<ComponentProps<typeof BaseAccordion.Item>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** One row: a header and its panel. Give it a `value` to open it from the root's `value`/`defaultValue`. Rows are separated by hairlines. */
function Item({ className, ...props }: AccordionItemProps) {
  return <BaseAccordion.Item {...props} className={merge(styles.item, className)} />;
}

export interface AccordionHeaderProps extends Omit<ComponentProps<typeof BaseAccordion.Header>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The heading that holds the trigger, an `<h3>` by default; pass `render={<h2 />}` to fit your page's outline. */
function Header({ className, ...props }: AccordionHeaderProps) {
  return <BaseAccordion.Header {...props} className={merge(styles.header, className)} />;
}

export interface AccordionTriggerProps extends Omit<ComponentProps<typeof BaseAccordion.Trigger>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The button that opens and closes its panel: a ghost glass row with the label at the start and a
 * chevron at the end, which turns when the panel is open. Its text is its accessible name.
 */
function Trigger({ className, children, ...props }: AccordionTriggerProps) {
  return (
    <BaseAccordion.Trigger {...props} className={merge(styles.trigger, className)}>
      <span className={styles.label}>{children}</span>
      {/* Chevron drawn for fader-ui (clean-room rule 17, ATTRIBUTION.md); CSS turns it when open. */}
      <svg className={styles.chevron} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </BaseAccordion.Trigger>
  );
}

export interface AccordionPanelProps extends Omit<ComponentProps<typeof BaseAccordion.Panel>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The content of an item, shown while it is open. It opens and closes by height (at once under reduced
 * motion). Its children sit in a padded inner box, so the animated box itself has no padding to show when closed.
 */
function Panel({ className, children, ...props }: AccordionPanelProps) {
  return (
    <BaseAccordion.Panel {...props} className={merge(styles.panel, className)}>
      <div className={styles.content}>{children}</div>
    </BaseAccordion.Panel>
  );
}

/**
 * A stack of rows that each show or hide a section of content, on glass: hairlines between rows, a ghost
 * trigger with a turning chevron, and panels that open by height. Built on Base UI's Accordion, which sets
 * the trigger's `aria-expanded` and the panel's `region` role. Compose its parts:
 * `Accordion.Root` > `Accordion.Item` > (`Accordion.Header` > `Accordion.Trigger`, `Accordion.Panel`).
 */
export const Accordion = { Root, Item, Header, Trigger, Panel };
