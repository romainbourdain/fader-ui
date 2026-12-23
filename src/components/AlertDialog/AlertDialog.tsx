import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog';
import type { ComponentProps } from 'react';
import {
  Dialog,
  type DialogActionsProps,
  type DialogBackdropProps,
  type DialogCloseProps,
  type DialogDescriptionProps,
  type DialogPopupProps,
  type DialogPortalProps,
  type DialogTitleProps,
} from '../Dialog';

// Base UI's alert dialog differs from its dialog only by its Root, which sets the role
// (`alertdialog`) and turns off dismissal by a click outside; every other part is the dialog's (its
// Trigger only types `handle` for an alert dialog) and reads both from the root. So the parts below
// are Dialog's own, styles and direction handling included; only their documentation differs.

export type AlertDialogRootProps = ComponentProps<typeof BaseAlertDialog.Root>;

/**
 * Groups one alert dialog's parts and holds its open state (`open`/`defaultOpen`, `onOpenChange`).
 * Always modal: the page behind is inert and does not scroll. Renders no element.
 */
function Root(props: AlertDialogRootProps) {
  return <BaseAlertDialog.Root {...props} />;
}

export interface AlertDialogTriggerProps extends Omit<ComponentProps<typeof BaseAlertDialog.Trigger>, 'className'> {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The control that opens the alert dialog. It has no style of its own: render a fader-ui control
 * through it, `<AlertDialog.Trigger render={<Button variant="destructive" />}>Delete</AlertDialog.Trigger>`.
 * Focus returns to it on close.
 */
function Trigger(props: AlertDialogTriggerProps) {
  return <BaseAlertDialog.Trigger {...props} />;
}

export type AlertDialogPortalProps = DialogPortalProps;

/** Moves the open alert dialog to the end of `<body>` (or into `container`), out of any clipping or stacking parent. */
function Portal(props: AlertDialogPortalProps) {
  return <Dialog.Portal {...props} />;
}

export type AlertDialogBackdropProps = DialogBackdropProps;

/**
 * The scrim: Dialog's smoked, slightly blurred layer over the whole viewport, just below the alert
 * dialog. A click on it does not close the alert dialog.
 */
function Backdrop(props: AlertDialogBackdropProps) {
  return <Dialog.Backdrop {...props} />;
}

export type AlertDialogPopupProps = DialogPopupProps;

/**
 * The alert dialog itself (`role="alertdialog"`, `aria-modal="true"`): Dialog's floating glass
 * panel, centred in the viewport, with the same motion and the same `fader-dialog-*` class names.
 * In a right-to-left app that sets `dir` on a container rather than on `<html>`, wrap it in Base UI's
 * `DirectionProvider`: the portal leaves that container, and the popup takes its direction from the provider.
 */
function Popup(props: AlertDialogPopupProps) {
  // An alert dialog is always modal; `aria-modal` says so. Base UI hides the rest of the page from
  // assistive technology but does not set it, and without it accessibility checkers (axe) see no
  // open modal behind an `alertdialog` (they only infer one from `role="dialog"`) and report the
  // hidden trigger and focus guards as hidden focusable content.
  return <Dialog.Popup aria-modal="true" {...props} />;
}

export type AlertDialogTitleProps = DialogTitleProps;

/** The alert dialog's heading (an `<h2>`), in the panel title style. It names the alert dialog for assistive technology. */
function Title(props: AlertDialogTitleProps) {
  return <Dialog.Title {...props} />;
}

export type AlertDialogDescriptionProps = DialogDescriptionProps;

/**
 * A sentence under the title, in muted text: what happens if the user goes ahead. It describes the
 * alert dialog for assistive technology, which reads it when the alert dialog opens.
 */
function Description(props: AlertDialogDescriptionProps) {
  return <Dialog.Description {...props} />;
}

export type AlertDialogActionsProps = DialogActionsProps;

/**
 * The row of buttons at the bottom of the alert dialog, aligned to its end edge, with the main
 * action last. Put the safe choice (Cancel) first: it is the first control, so it takes focus when
 * the alert dialog opens. A layout part of fader-ui's own (Base UI has none).
 */
function Actions(props: AlertDialogActionsProps) {
  return <Dialog.Actions {...props} />;
}

export type AlertDialogCloseProps = DialogCloseProps;

/**
 * A control that closes the alert dialog. It has no style of its own: render a fader-ui control
 * through it, `<AlertDialog.Close render={<Button />}>Cancel</AlertDialog.Close>`. Escape closes the
 * alert dialog too; a click on the scrim does not. For the action itself, run it in the control's
 * `onClick`.
 */
function Close(props: AlertDialogCloseProps) {
  return <Dialog.Close {...props} />;
}

/**
 * A modal window that asks the user to confirm or cancel an action before going on, such as deleting
 * something for good. It looks like Dialog (floating glass over the smoked scrim) but is announced
 * as an alert, and a click outside it does not close it: the user answers with a button or Escape.
 * Built on Base UI's AlertDialog, which traps focus and returns it to the trigger. Compose its parts:
 * `AlertDialog.Root` > (`AlertDialog.Trigger`, `AlertDialog.Portal` > (`AlertDialog.Backdrop`,
 * `AlertDialog.Popup` > (`AlertDialog.Title`, `AlertDialog.Description`, `AlertDialog.Actions` >
 * `AlertDialog.Close`))).
 */
export const AlertDialog = { Root, Trigger, Portal, Backdrop, Popup, Title, Description, Actions, Close };
