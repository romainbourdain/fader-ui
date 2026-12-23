import { useRender } from '@base-ui/react/use-render';
import type { ComponentProps, ReactNode, Ref } from 'react';
import styles from './Alert.module.css';
import { DangerGlyph, NoteGlyph, SuccessGlyph, WarningGlyph } from './icons';

export type AlertTone = 'neutral' | 'success' | 'warning' | 'danger';

const glyphs: Record<AlertTone, () => ReactNode> = {
  neutral: NoteGlyph,
  success: SuccessGlyph,
  warning: WarningGlyph,
  danger: DangerGlyph,
};

/** The icon's default text alternative: the status it shows. A neutral note reports none. */
const statusLabels: Record<AlertTone, string | undefined> = {
  neutral: undefined,
  success: 'Success',
  warning: 'Warning',
  danger: 'Error',
};

function join(own: string | undefined, extra: string | undefined): string | undefined {
  return extra ? `${own} ${extra}` : own;
}

export interface AlertRootProps extends Omit<ComponentProps<'div'>, 'className'> {
  /**
   * What the message reports. `neutral` (default) is a note, its icon on raised glass; `success`,
   * `warning` and `danger` put their icon on that status's tinted plate. Each tone has its own icon
   * shape, and the title should say the status in words too, so colour is never the only cue.
   */
  tone?: AlertTone;
  /**
   * Replaces the tone's icon: an inline SVG drawn in `currentColor`, which the plate sizes to
   * `1.25em`. It still sits on the tone's plate and still takes `iconLabel` as its name.
   */
  icon?: ReactNode;
  /**
   * The icon's text alternative, read before the title. Defaults to the status in English
   * (`Success`, `Warning`, `Error`; none for `neutral`): pass a translation, or `''` when the title
   * already says the status, to hide the icon from assistive technology.
   */
  iconLabel?: string;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A message that stays in the page: a glass surface with a status icon on its tinted plate, a
 * title, a description and optional actions. It is not a dialog and does not disappear by itself.
 *
 * It has no live-region role by default, because a message that is there when the page loads should
 * not be announced over everything else. When you show or change one in response to something,
 * pass `role="status"` (read politely, once the screen reader is idle), or `role="alert"` only
 * for an urgent message that needs attention now (it interrupts). Screen readers read a `status`
 * when its content changes, so keep that Alert mounted and change its content; an `alert` is read
 * even when it is inserted.
 */
function AlertRoot({ tone = 'neutral', icon, iconLabel, className, children, ...props }: AlertRootProps) {
  const Glyph = glyphs[tone];
  const label = iconLabel ?? statusLabels[tone];
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  return (
    <div {...props} data-tone={tone} className={join(styles.root, className)}>
      <span {...a11y} className={styles.icon}>
        {icon ?? <Glyph />}
      </span>
      <div className={styles.content}>{children}</div>
    </div>
  );
}

export interface AlertTitleProps extends Omit<ComponentProps<'div'>, 'className'> {
  /** The element to render instead of a `div`, such as a heading (`<h2 />`) when the message starts a section. */
  render?: useRender.RenderProp;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The message in a few words, in semibold body text. Say the status in it ("Recording stopped"). */
function AlertTitle({ render, className, ref, ...props }: AlertTitleProps) {
  return useRender({
    render,
    ref: ref as Ref<HTMLElement> | undefined,
    props: { ...props, className: join(styles.title, className) },
  });
}

export interface AlertPartProps extends Omit<ComponentProps<'div'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The details, in muted body text: what happened and what to do. It may hold paragraphs or a list. */
function AlertDescription({ className, ...props }: AlertPartProps) {
  return <div {...props} className={join(styles.description, className)} />;
}

/** A row of buttons under the text, at the start: what the person can do about the message. */
function AlertActions({ className, ...props }: AlertPartProps) {
  return <div {...props} className={join(styles.actions, className)} />;
}

/** An alert's parts: `Root`, `Title`, `Description` and `Actions`. */
export const Alert = {
  Root: AlertRoot,
  Title: AlertTitle,
  Description: AlertDescription,
  Actions: AlertActions,
};
