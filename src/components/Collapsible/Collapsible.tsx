import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
import type { ComponentProps } from 'react';
import { Chevron } from '../Accordion/Chevron';
import styles from './Collapsible.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export interface CollapsibleRootProps extends Omit<ComponentProps<typeof BaseCollapsible.Root>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * Holds whether the panel is open: `open`/`defaultOpen` with `onOpenChange`. `disabled` locks the trigger.
 */
function Root({ className, ...props }: CollapsibleRootProps) {
  return <BaseCollapsible.Root {...props} className={merge(styles.root, className)} />;
}

export interface CollapsibleTriggerProps extends Omit<ComponentProps<typeof BaseCollapsible.Trigger>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The button that opens and closes the panel: the same ghost glass row as Accordion's trigger, with the
 * label at the start and a chevron at the end, which turns when the panel is open. Its text is its accessible name.
 */
function Trigger({ className, children, ...props }: CollapsibleTriggerProps) {
  return (
    <BaseCollapsible.Trigger {...props} className={merge(styles.trigger, className)}>
      <span className={styles.label}>{children}</span>
      <Chevron className={styles.chevron} />
    </BaseCollapsible.Trigger>
  );
}

export interface CollapsiblePanelProps extends Omit<ComponentProps<typeof BaseCollapsible.Panel>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The content, shown while the collapsible is open. It opens and closes by height (at once under reduced
 * motion). Its children sit in a padded inner box, so the animated box itself has no padding to show when closed.
 */
function Panel({ className, children, ...props }: CollapsiblePanelProps) {
  return (
    <BaseCollapsible.Panel {...props} className={merge(styles.panel, className)}>
      <div className={styles.content}>{children}</div>
    </BaseCollapsible.Panel>
  );
}

/**
 * One section of content that the user shows or hides, on glass: a ghost trigger with a turning chevron and
 * a panel that opens by height, like a single Accordion row. Built on Base UI's Collapsible, which sets the
 * trigger's `aria-expanded` and `aria-controls`. Compose its parts:
 * `Collapsible.Root` > (`Collapsible.Trigger`, `Collapsible.Panel`).
 */
export const Collapsible = { Root, Trigger, Panel };
