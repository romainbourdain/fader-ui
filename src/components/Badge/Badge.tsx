import type { ComponentProps } from 'react';
import styles from './Badge.module.css';

export type BadgeTone = 'neutral' | 'teal' | 'coral' | 'orange' | 'lilac' | 'success' | 'warning' | 'danger';

export interface BadgeProps extends Omit<ComponentProps<'span'>, 'className'> {
  /**
   * The badge's colour. `neutral`, the default, is raised glass: use it unless the colour itself says
   * something. A status tone (`success`, `warning`, `danger`) reports a status. An accent tone (`teal`,
   * `coral`, `orange`, `lilac`) is for a hue the page gives a meaning to, such as a channel or a category
   * with a key; it never decorates. A tone is never the only cue: the badge's text must say what the
   * colour means. Coral looks close to danger, so never use it for a status.
   */
  tone?: BadgeTone;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A small glass pill that labels or counts something: a status, a tag, a number. It is not
 * interactive; put it next to a control, or inside one, rather than making it clickable.
 *
 * Keep the text short: the pill stays on one line and does not truncate. A bare count ("12")
 * needs nearby text that says what it counts, or the count itself must say it ("12 takes").
 */
export function Badge({ tone = 'neutral', className, ...props }: BadgeProps) {
  return <span {...props} data-tone={tone} className={className ? `${styles.root} ${className}` : styles.root} />;
}
