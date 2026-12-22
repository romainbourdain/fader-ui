import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { useDirection } from '@base-ui/react/direction-provider';
import type { ComponentProps } from 'react';
import styles from './Dialog.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export type DialogRootProps = ComponentProps<typeof BaseDialog.Root>;

/**
 * Groups one dialog's parts and holds its open state (`open`/`defaultOpen`, `onOpenChange`).
 * Modal by default: the page behind is inert and does not scroll. Renders no element.
 */
function Root(props: DialogRootProps) {
  return <BaseDialog.Root {...props} />;
}

export interface DialogTriggerProps extends Omit<ComponentProps<typeof BaseDialog.Trigger>, 'className'> {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The control that opens the dialog. It has no style of its own: render a fader-ui control through
 * it, `<Dialog.Trigger render={<Button />}>Edit</Dialog.Trigger>`. Focus returns to it on close.
 */
function Trigger(props: DialogTriggerProps) {
  return <BaseDialog.Trigger {...props} />;
}

export type DialogPortalProps = Omit<ComponentProps<typeof BaseDialog.Portal>, 'className'> & {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
};

/** Moves the open dialog to the end of `<body>` (or into `container`), out of any clipping or stacking parent. */
function Portal(props: DialogPortalProps) {
  return <BaseDialog.Portal {...props} />;
}

export interface DialogBackdropProps extends Omit<ComponentProps<typeof BaseDialog.Backdrop>, 'className' | 'children'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The scrim: a smoked, slightly blurred layer over the whole viewport, just below the dialog
 * (`--fader-z-scrim`). It fades in and out with the dialog. A nested dialog draws none unless
 * given `forceRender`.
 */
function Backdrop({ className, ...props }: DialogBackdropProps) {
  return <BaseDialog.Backdrop {...props} className={merge(styles.backdrop, className)} />;
}

export interface DialogPopupProps extends Omit<ComponentProps<typeof BaseDialog.Popup>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The dialog itself: a floating glass panel centred in the viewport, on the floating layer
 * (`--fader-z-floating`), `--fader-dialog-inline-size` wide at most. Its parts stack from top to
 * bottom; content taller than the viewport scrolls inside it. It fades and grows in, and fades out
 * faster; under reduced motion it appears and disappears at once.
 * In a right-to-left app that sets `dir` on a container rather than on `<html>`, wrap it in Base UI's
 * `DirectionProvider`: the portal leaves that container, and the popup takes its direction from the provider.
 */
function Popup({ className, ...props }: DialogPopupProps) {
  // The portal moves the popup out of the subtree whose `dir` it would inherit. A right-to-left
  // context from Base UI's provider is carried over as `dir`; without one, the page's `dir` applies.
  const direction = useDirection();
  return (
    <BaseDialog.Popup
      dir={direction === 'rtl' ? 'rtl' : undefined}
      {...props}
      className={merge(styles.popup, className)}
    />
  );
}

export interface DialogTitleProps extends Omit<ComponentProps<typeof BaseDialog.Title>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The dialog's heading (an `<h2>`), in the panel title style. It names the dialog for assistive technology. */
function Title({ className, ...props }: DialogTitleProps) {
  return <BaseDialog.Title {...props} className={merge(styles.title, className)} />;
}

export interface DialogDescriptionProps extends Omit<ComponentProps<typeof BaseDialog.Description>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A sentence under the title, in muted text. It describes the dialog for assistive technology. */
function Description({ className, ...props }: DialogDescriptionProps) {
  return <BaseDialog.Description {...props} className={merge(styles.description, className)} />;
}

export interface DialogActionsProps extends Omit<ComponentProps<'div'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * The row of buttons at the bottom of the dialog, aligned to its end edge, with the main action
 * last. It wraps when the dialog is narrow. A layout part of fader-ui's own (Base UI has none).
 */
function Actions({ className, ...props }: DialogActionsProps) {
  return <div {...props} className={merge(styles.actions, className)} />;
}

export interface DialogCloseProps extends Omit<ComponentProps<typeof BaseDialog.Close>, 'className'> {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A control that closes the dialog. It has no style of its own: render a fader-ui control through
 * it, `<Dialog.Close render={<Button />}>Cancel</Dialog.Close>`. Escape and a click on the scrim
 * close the dialog too.
 */
function Close(props: DialogCloseProps) {
  return <BaseDialog.Close {...props} />;
}

/**
 * A modal window on floating glass over a smoked scrim, for a task or a message that needs the
 * user's attention before they go back to the page. Built on Base UI's Dialog, which traps focus,
 * closes on Escape and returns focus to the trigger. Compose its parts:
 * `Dialog.Root` > (`Dialog.Trigger`, `Dialog.Portal` > (`Dialog.Backdrop`, `Dialog.Popup` >
 * (`Dialog.Title`, `Dialog.Description`?, content, `Dialog.Actions` > `Dialog.Close`))).
 */
export const Dialog = { Root, Trigger, Portal, Backdrop, Popup, Title, Description, Actions, Close };
