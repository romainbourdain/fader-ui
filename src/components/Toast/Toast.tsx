import { useDirection } from '@base-ui/react/direction-provider';
import { Toast as BaseToast } from '@base-ui/react/toast';
import { createContext, use, type ComponentProps, type ReactNode } from 'react';
import floating from '../_shared/floating.module.css';
import { DangerGlyph, NoteGlyph, SuccessGlyph, WarningGlyph } from '../Alert/icons';
import { Button, type ButtonVariant } from '../Button';
import styles from './Toast.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export type ToastTone = 'neutral' | 'success' | 'warning' | 'danger';
export type ToastPlacement = 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end';
type SwipeDirection = 'up' | 'down' | 'left' | 'right';

/** The manager a toast is added with, outside React: `Toast.createManager()`, given to `Toast.Provider`. */
export type ToastManager = ReturnType<typeof BaseToast.createToastManager>;
/** One toast as the manager holds it: what `Toast.useManager().toasts` lists and `Toast.Root` takes. */
export type ToastObject = ComponentProps<typeof BaseToast.Root>['toast'];

/*
 * The tones' glyphs are Alert's (same shapes, same meaning). The two maps below mirror Alert's
 * private ones; they stay in step with Alert's: a status reads the same in both.
 */
const glyphs: Record<ToastTone, () => ReactNode> = {
  neutral: NoteGlyph,
  success: SuccessGlyph,
  warning: WarningGlyph,
  danger: DangerGlyph,
};

const statusLabels: Record<ToastTone, string | undefined> = {
  neutral: undefined,
  success: 'Success',
  warning: 'Warning',
  danger: 'Error',
};

/** A toast's `type` as one of our tones; any other type (or none) is a neutral note. */
function toneOf(type: string | undefined): ToastTone {
  return type === 'success' || type === 'warning' || type === 'danger' ? type : 'neutral';
}

/** The viewport's placement, so each toast can be swiped towards the edges it sits against. */
const PlacementContext = createContext<ToastPlacement | undefined>(undefined);

/**
 * The directions a toast can be swiped away in: towards the screen edge its stack sits against,
 * and towards the side it is aligned to (none for a centred stack). `start` and `end` are read
 * from the direction `DirectionProvider` gives.
 */
function swipeDirectionsFor(placement: ToastPlacement, direction: 'ltr' | 'rtl'): SwipeDirection[] {
  const [block, inline] = placement.split('-');
  const directions: SwipeDirection[] = [block === 'top' ? 'up' : 'down'];
  if (inline === 'start') directions.push(direction === 'rtl' ? 'right' : 'left');
  if (inline === 'end') directions.push(direction === 'rtl' ? 'left' : 'right');
  return directions;
}

export type ToastProviderProps = ComponentProps<typeof BaseToast.Provider>;

/**
 * Holds the toasts of an app, or of a part of it. Put it around the app with a `Toast.Portal` >
 * `Toast.Viewport` inside. `timeout` is how long a toast stays, in ms (default 5000; `0` keeps it
 * until it is closed), and `limit` how many show at once (default 3; older ones hide until there is
 * room). Give it a `toastManager` from `Toast.createManager()` to add toasts from outside React.
 * Renders no element.
 */
function Provider(props: ToastProviderProps) {
  return <BaseToast.Provider {...props} />;
}

export type ToastPortalProps = Omit<ComponentProps<typeof BaseToast.Portal>, 'className'> & {
  /** Extra class names. A string only (Base UI's state function is not supported). */
  className?: string;
};

/** Moves the viewport to the end of `<body>` (or into `container`), out of any clipping or stacking parent. */
function Portal(props: ToastPortalProps) {
  return <BaseToast.Portal {...props} />;
}

export interface ToastViewportProps extends Omit<ComponentProps<typeof BaseToast.Viewport>, 'className'> {
  /**
   * The corner or edge of the screen the stack sits in (default `bottom-end`). Toasts pile up away
   * from that edge, and can be swiped back towards it or to the side they are aligned to. `start`
   * and `end` follow the reading direction; the swipe sides read it from
   * `DirectionProvider`, not from a bare `dir`.
   */
  placement?: ToastPlacement;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The fixed area where toasts show, on the floating layer, `--fader-toast-viewport-margin` from the
 * screen's edges. It is a polite live region named "Notifications" (rename it with `aria-label`):
 * screen readers read each toast as it arrives. F6 moves focus into it and back. While the pointer
 * is over it or the keyboard is in it, the stack spreads out and every toast's timer stops.
 * In a right-to-left app, wrap it in `DirectionProvider`: the sides a toast is swiped
 * towards follow that provider, not the `dir` attribute, and the portal takes the viewport out of
 * any `dir` container (the provider's direction is carried over to it).
 */
function Viewport({ placement = 'bottom-end', className, children, ...props }: ToastViewportProps) {
  // The portal leaves the subtree, so a right-to-left context is carried over as `dir` (as Popover does).
  const direction = useDirection();
  return (
    <BaseToast.Viewport
      dir={direction === 'rtl' ? 'rtl' : undefined}
      {...props}
      data-placement={placement}
      className={merge(styles.viewport, className)}
    >
      <PlacementContext value={placement}>{children}</PlacementContext>
    </BaseToast.Viewport>
  );
}

export interface ToastRootProps extends Omit<ComponentProps<typeof BaseToast.Root>, 'className'> {
  /**
   * Replaces the tone's icon: an inline SVG drawn in `currentColor`, which the plate sizes to
   * `1.25em`. It still sits on the tone's plate and still takes `iconLabel` as its name.
   */
  icon?: ReactNode;
  /**
   * The icon's text alternative, read before the title. Defaults to the status in English
   * (`Success`, `Warning`, `Error`; none for a neutral toast): pass a translation, or `''` when the
   * title already says the status, to hide the icon from assistive technology.
   */
  iconLabel?: string;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * One toast: a panel of floating glass with a status icon on its tinted plate, and its parts
 * (`Toast.Title`, `Toast.Description`, `Toast.Action`?, `Toast.Close`?) in a column beside it.
 * Render one per toast of `Toast.useManager().toasts`, with the toast as `toast` and its id as `key`.
 *
 * The tone comes from the toast's `type`: `success`, `warning` or `danger` put their icon on that
 * status's plate; any other type is a neutral note on raised glass. Each tone has its own icon
 * shape, and the title should say the status in words too. A toast can be swiped away towards the
 * edges its viewport sits against (`swipeDirection` overrides them), and Escape closes it while it
 * has focus. It fades and grows in like other floating glass and fades out faster; under reduced
 * motion it appears and disappears at once.
 */
function Root({ toast, swipeDirection, icon, iconLabel, className, children, ...props }: ToastRootProps) {
  const placement = use(PlacementContext);
  const direction = useDirection();
  const tone = toneOf(toast.type);
  const Glyph = glyphs[tone];
  const label = iconLabel ?? statusLabels[tone];
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };
  return (
    <BaseToast.Root
      {...props}
      toast={toast}
      swipeDirection={swipeDirection ?? (placement && swipeDirectionsFor(placement, direction))}
      data-tone={tone}
      className={merge(`${floating.popup} ${styles.root}`, className)}
    >
      <BaseToast.Content className={styles.content}>
        <span {...a11y} className={styles.icon}>
          {icon ?? <Glyph />}
        </span>
        <div className={styles.body}>{children}</div>
      </BaseToast.Content>
    </BaseToast.Root>
  );
}

export interface ToastTitleProps extends Omit<ComponentProps<typeof BaseToast.Title>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The toast in a few words, in the glass title weight (medium) at body size; say the status in it ("Export
 * failed"). It names the toast. Without children it shows the toast's `title`, and it renders
 * nothing when there is none. Renders an `<h2>`; change the level with `render`.
 */
function Title({ className, ...props }: ToastTitleProps) {
  return <BaseToast.Title {...props} className={merge(styles.title, className)} />;
}

export interface ToastDescriptionProps extends Omit<ComponentProps<typeof BaseToast.Description>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A line or two of muted text under the title. Without children it shows the toast's
 * `description`, and it renders nothing when there is none. Renders a `<p>`.
 */
function Description({ className, ...props }: ToastDescriptionProps) {
  return <BaseToast.Description {...props} className={merge(styles.description, className)} />;
}

export interface ToastActionProps extends Omit<ComponentProps<typeof BaseToast.Action>, 'className' | 'render'> {
  /** How strongly the button asks to be pressed (Button's variants; default `secondary`). */
  variant?: ButtonVariant;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A small button under the text for the one thing the person can do about the toast ("Undo",
 * "Retry"). It is a fader-ui `Button` (`size="sm"`). Its label and `onClick` come from the toast's
 * `actionProps`, or from its own props; it renders nothing without a label. Pressing it does not
 * close the toast: call `close(id)` in its handler when it should.
 */
function Action({ variant = 'secondary', className, ...props }: ToastActionProps) {
  return <BaseToast.Action {...props} render={<Button size="sm" variant={variant} />} className={merge(styles.action, className)} />;
}

export interface ToastCloseProps extends Omit<ComponentProps<typeof BaseToast.Close>, 'className' | 'render'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/** A cross, drawn for fader-ui (clean-room rule 17); the button carries the name. */
function CloseGlyph() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" />
    </svg>
  );
}

/**
 * A round ghost button with a cross in the toast's top-end corner, that closes it. Its name is
 * "Close" by default: pass a translation as `aria-label`. Its children replace the cross.
 *
 * Base UI hides it from assistive technology while the stack is collapsed and it does not have
 * focus, so the toast is announced without it. It is then out of the tab order too (a hidden
 * element must not take focus): the keyboard reaches it once focus is in the stack, which spreads
 * the stack out and shows it again.
 */
function Close({ className, children, 'aria-label': ariaLabel = 'Close', ...props }: ToastCloseProps) {
  return (
    <BaseToast.Close
      {...props}
      aria-label={ariaLabel}
      className={merge(styles.close, className)}
      render={({ className: buttonClassName = '', ...buttonProps }) => (
        <Button
          {...buttonProps}
          className={buttonClassName}
          variant="ghost"
          size="sm"
          tabIndex={buttonProps['aria-hidden'] ? -1 : (buttonProps.tabIndex ?? 0)}
        />
      )}
    >
      {children ?? <CloseGlyph />}
    </BaseToast.Close>
  );
}

/**
 * Short messages that appear on floating glass at an edge of the screen, then go away by
 * themselves: a status icon, a title, a description, an optional action and a close button.
 * Several pile up into a stack that spreads out under the pointer or the keyboard. Built on Base
 * UI's Toast, which adds and times them, pauses their timers while the stack is hovered, focused
 * or the window is in the background, announces them politely, and lets them be swiped away.
 *
 * Compose its parts: `Toast.Provider` > (app, `Toast.Portal` > `Toast.Viewport` > a list of
 * `Toast.Root` > (`Toast.Title`, `Toast.Description`, `Toast.Action`?, `Toast.Close`?)). Add a
 * toast with `Toast.useManager().add({ title, description, type, timeout, actionProps })`, or with
 * the `add` of a manager from `Toast.createManager()` given to the provider.
 */
export const Toast = {
  Provider,
  Portal,
  Viewport,
  Root,
  Title,
  Description,
  Action,
  Close,
  /** The toasts and the functions that add, update and close them. Call it under `Toast.Provider`. */
  useManager: BaseToast.useToastManager,
  /** A manager to add toasts from outside React; give it to `Toast.Provider` as `toastManager`. */
  createManager: BaseToast.createToastManager,
};
