import type { ComponentProps } from 'react';
import styles from './Badge.module.css';

export type BadgeTone = 'neutral' | 'lilac' | 'success' | 'warning' | 'danger';

export interface BadgeProps extends Omit<ComponentProps<'span'>, 'className'> {
  /**
   * The badge's colour. `neutral` is raised glass; the others are tinted plates with text in that
   * colour's shade. A tone is never the only cue: the badge's text must say what the colour means.
   */
  tone?: BadgeTone;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A small glass pill that labels or counts something: a status, a tag, a number. It is not
 * interactive; put it next to a control, or inside one, rather than making it clickable.
 */
export function Badge({ tone = 'neutral', className, ...props }: BadgeProps) {
  return <span {...props} data-tone={tone} className={className ? `${styles.root} ${className}` : styles.root} />;
}
