import { useDirection } from '@base-ui/react/direction-provider';
import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import type { ComponentProps } from 'react';
import styles from './Drawer.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export type DrawerRootProps = ComponentProps<typeof BaseDrawer.Root>;

/**
 * Groups one drawer's parts and holds its open state (`open`/`defaultOpen`, `onOpenChange`).
 * `swipeDirection` picks the edge the drawer sits on, which is also the way a swipe dismisses it:
 * `down` (the default) for the bottom edge, `up` for the top, `left` or `right` for a side.
 * Modal by default: the page behind is inert and does not scroll. Renders no element.
 */
function Root(props: DrawerRootProps) {
  return <BaseDrawer.Root {...props} />;
}

export interface DrawerTriggerProps extends Omit<ComponentProps<typeof BaseDrawer.Trigger>, 'className'> {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The control that opens the drawer. It has no style of its own: render a fader-ui control through
 * it, `<Drawer.Trigger render={<Button />}>Settings</Drawer.Trigger>`. Focus returns to it on close.
 */
function Trigger(props: DrawerTriggerProps) {
  return <BaseDrawer.Trigger {...props} />;
}

export type DrawerPortalProps = Omit<ComponentProps<typeof BaseDrawer.Portal>, 'className'> & {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
};

/** Moves the open drawer to the end of `<body>` (or into `container`), out of any clipping or stacking parent. */
function Portal(props: DrawerPortalProps) {
  return <BaseDrawer.Portal {...props} />;
}

export interface DrawerBackdropProps extends Omit<ComponentProps<typeof BaseDrawer.Backdrop>, 'className' | 'children'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The scrim: a smoked, slightly blurred layer over the whole viewport, just below the drawer
 * (`--fader-z-scrim`), as behind a dialog. It fades in and out with the drawer, and lightens as the
 * drawer is swiped away. A nested drawer draws none unless given `forceRender`.
 */
function Backdrop({ className, ...props }: DrawerBackdropProps) {
  return <BaseDrawer.Backdrop {...props} className={merge(styles.backdrop, className)} />;
}

export interface DrawerPopupProps extends Omit<ComponentProps<typeof BaseDrawer.Popup>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The drawer itself: a floating glass panel against the edge `swipeDirection` names, on the
 * floating layer (`--fader-z-floating`). A side drawer is `--fader-drawer-inline-size` wide and as
 * tall as the viewport; a top or bottom drawer is as wide as the viewport up to
 * `--fader-drawer-sheet-inline-size`, sized to its content, with a grip on its inner edge. It always
 * leaves a strip of scrim open, and content too long for it scrolls inside it. It slides in from its
 * edge and back out; under reduced motion it appears and disappears at once.
 * It wraps Base UI's `Drawer.Viewport` (which listens for the swipe) around itself and
 * `Drawer.Content` around its children, so a mouse drag on the text selects it instead of moving the
 * drawer (touch still swipes from anywhere).
 * In a right-to-left app that sets `dir` on a container rather than on `<html>`, wrap it in Base UI's
 * `DirectionProvider`: the portal leaves that container, and the popup takes its direction from the provider.
 */
function Popup({ className, children, ...props }: DrawerPopupProps) {
  // The portal moves the popup out of the subtree whose `dir` it would inherit. A right-to-left
  // context from Base UI's provider is carried over as `dir`; without one, the page's `dir` applies.
  const direction = useDirection();
  return (
    <BaseDrawer.Viewport className={styles.viewport}>
      <BaseDrawer.Popup
        dir={direction === 'rtl' ? 'rtl' : undefined}
        {...props}
        className={merge(styles.popup, className)}
      >
        <BaseDrawer.Content className={styles.content}>{children}</BaseDrawer.Content>
      </BaseDrawer.Popup>
    </BaseDrawer.Viewport>
  );
}

export interface DrawerTitleProps extends Omit<ComponentProps<typeof BaseDrawer.Title>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** The drawer's heading (an `<h2>`), in the panel title style. It names the drawer for assistive technology. */
function Title({ className, ...props }: DrawerTitleProps) {
  return <BaseDrawer.Title {...props} className={merge(styles.title, className)} />;
}

export interface DrawerDescriptionProps extends Omit<ComponentProps<typeof BaseDrawer.Description>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A sentence under the title, in muted text. It describes the drawer for assistive technology. */
function Description({ className, ...props }: DrawerDescriptionProps) {
  return <BaseDrawer.Description {...props} className={merge(styles.description, className)} />;
}

export interface DrawerActionsProps extends Omit<ComponentProps<'div'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * The row of buttons at the bottom of the drawer's content, aligned to its end edge, with the main
 * action last. It wraps when the drawer is narrow. A layout part of fader-ui's own (Base UI has none).
 */
function Actions({ className, ...props }: DrawerActionsProps) {
  return <div {...props} className={merge(styles.actions, className)} />;
}

export interface DrawerCloseProps extends Omit<ComponentProps<typeof BaseDrawer.Close>, 'className'> {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A control that closes the drawer. It has no style of its own: render a fader-ui control through
 * it, `<Drawer.Close render={<Button />}>Done</Drawer.Close>`. Escape, a click on the scrim and a
 * swipe towards the drawer's edge close it too.
 */
function Close(props: DrawerCloseProps) {
  return <BaseDrawer.Close {...props} />;
}

/**
 * A panel on floating glass that slides in from an edge of the screen over a smoked scrim, for
 * settings, details or a short task beside the page; a swipe towards its edge puts it away. Built on
 * Base UI's Drawer, which traps focus, closes on Escape, handles the swipe and returns focus to the
 * trigger. Compose its parts: `Drawer.Root` > (`Drawer.Trigger`, `Drawer.Portal` > (`Drawer.Backdrop`,
 * `Drawer.Popup` > (`Drawer.Title`, `Drawer.Description`?, content, `Drawer.Actions` > `Drawer.Close`))).
 */
export const Drawer = { Root, Trigger, Portal, Backdrop, Popup, Title, Description, Actions, Close };
