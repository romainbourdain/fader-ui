import { useDirection } from '@base-ui/react/direction-provider';
import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area';
import { createContext, useCallback, useContext, useRef, type ComponentProps, type Ref, type RefObject } from 'react';
import styles from './ScrollArea.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') ref(value);
  else if (ref) ref.current = value;
}

/*
 * Base UI 1.10 places the thumb from the track's length as it measures it, and measures again only
 * on a scroll or when the viewport or the content resizes. A track that changes length on its own
 * leaves the thumb placed for the old length until the next scroll: with both scrollbars, the corner
 * Base UI sizes after its first measurement shortens both tracks, so an area that mounts scrolled part
 * way shows its thumbs too far along (by up to the scrollbar size). Each scrollbar watches its own
 * length and, when it changes, sends the viewport a scroll event, which makes Base UI measure again.
 */
class TrackResizeEvent extends Event {
  constructor() {
    super('scroll');
  }
}

const ViewportContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

export interface ScrollAreaRootProps extends Omit<ComponentProps<typeof BaseScrollArea.Root>, 'className'> {
  /**
   * When the scrollbars show. `auto` shows them while the pointer is over the area, while it
   * scrolls and while the viewport has keyboard focus; `always` keeps them on screen.
   * @default 'auto'
   */
  scrollbars?: 'auto' | 'always' | undefined;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * Groups one scroll area's parts. It has no fill of its own, so it takes the look of whatever holds
 * it (a glass card, a popover, the canvas). Give it a block size (or a maximum) with `className`;
 * the viewport fills it. It draws the focus ring while the viewport has keyboard focus.
 */
function Root({ scrollbars = 'auto', className, ...props }: ScrollAreaRootProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  return (
    <ViewportContext.Provider value={viewportRef}>
      <BaseScrollArea.Root {...props} data-scrollbars={scrollbars} className={merge(styles.root, className)} />
    </ViewportContext.Provider>
  );
}

export interface ScrollAreaViewportProps extends Omit<ComponentProps<typeof BaseScrollArea.Viewport>, 'className'> {
  /**
   * Whether content fades out at each edge it continues past, so the overflow shows even while the
   * scrollbars are hidden. The fade is a mask: glass inside a fading viewport blurs only what the
   * viewport holds, not the page behind it. Turn it off when that matters.
   * @default true
   */
  fade?: boolean | undefined;
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The box that scrolls. Base UI puts it in the tab order while its content overflows, so the
 * keyboard can scroll it (arrows, Page Up/Down, Home/End, Space). Name it with `aria-label` or
 * `aria-labelledby`: a named viewport is a `region`, announced by that name when it takes focus.
 */
function Viewport({ fade = true, className, ref, onScroll, ...props }: ScrollAreaViewportProps) {
  const viewportRef = useContext(ViewportContext);
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (viewportRef) viewportRef.current = node;
      assignRef(ref, node);
    },
    [viewportRef, ref],
  );
  // Base UI measures the inline overflow edges with its direction context, not with the `dir` the
  // CSS reads: `data-direction` tells the CSS which side of the box is the inline start for the fade.
  const direction = useDirection();
  const named = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined;
  return (
    <BaseScrollArea.Viewport
      role={named ? 'region' : undefined}
      {...props}
      ref={setRef}
      // The scroll events the scrollbars send when their length changes are for Base UI only.
      onScroll={(event) => {
        if (!(event.nativeEvent instanceof TrackResizeEvent)) onScroll?.(event);
      }}
      data-direction={direction}
      data-fade={fade ? '' : undefined}
      className={merge(styles.viewport, className)}
    />
  );
}

export interface ScrollAreaContentProps extends Omit<ComponentProps<typeof BaseScrollArea.Content>, 'className'> {
  /** Class names for the content box, which has no style of its own. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * Holds what scrolls, inside the viewport. It is at least as wide as its widest child, so wide
 * content scrolls sideways instead of being squeezed. It adds no padding: the scrollbars float over
 * the content's inline end and bottom edges, so leave room there when text runs to the edge.
 */
function Content(props: ScrollAreaContentProps) {
  return <BaseScrollArea.Content {...props} />;
}

export interface ScrollAreaScrollbarProps extends Omit<ComponentProps<typeof BaseScrollArea.Scrollbar>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The strip along the viewport's inline end (`orientation="vertical"`, the default) or bottom
 * (`horizontal`) that holds the thumb. A press on it jumps towards that point. It renders only while
 * its axis overflows (`keepMounted` keeps it). Put a `ScrollArea.Thumb` inside it.
 */
function Scrollbar({ className, ref, ...props }: ScrollAreaScrollbarProps) {
  const viewportRef = useContext(ViewportContext);
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      assignRef(ref, node);
      if (!node || !viewportRef || typeof ResizeObserver === 'undefined') return undefined;
      const observer = new ResizeObserver(() => viewportRef.current?.dispatchEvent(new TrackResizeEvent()));
      observer.observe(node);
      return () => {
        observer.disconnect();
        assignRef(ref, null);
      };
    },
    [viewportRef, ref],
  );
  return <BaseScrollArea.Scrollbar {...props} ref={setRef} className={merge(styles.scrollbar, className)} />;
}

export interface ScrollAreaThumbProps extends Omit<ComponentProps<typeof BaseScrollArea.Thumb>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * A thin pill that shows how much of the content is in view and where; drag it to scroll. It takes
 * a stronger tone while the pointer is on its scrollbar.
 */
function Thumb({ className, ...props }: ScrollAreaThumbProps) {
  return <BaseScrollArea.Thumb {...props} className={merge(styles.thumb, className)} />;
}

export interface ScrollAreaCornerProps extends Omit<ComponentProps<typeof BaseScrollArea.Corner>, 'className'> {
  /** Extra class names, appended after the component's own class. A string only (Base UI's state function is not supported). */
  className?: string;
}

/**
 * The empty square where the two scrollbars meet, so neither runs under the other. Add it when
 * the area has both. It is transparent and hidden from assistive technology.
 */
function Corner({ className, ...props }: ScrollAreaCornerProps) {
  return <BaseScrollArea.Corner {...props} className={merge(styles.corner, className)} />;
}

/**
 * A box whose content scrolls behind thin pill scrollbars that show on hover, while scrolling and
 * on keyboard focus, with content fading out at the edges it continues past. Built on Base UI's
 * Scroll Area, which keeps native scrolling (wheel, touch, keyboard) and draws its own scrollbars.
 * Compose its parts: `ScrollArea.Root` > (`ScrollArea.Viewport` > `ScrollArea.Content`,
 * `ScrollArea.Scrollbar` > `ScrollArea.Thumb`, a horizontal `ScrollArea.Scrollbar`?, `ScrollArea.Corner`?).
 */
export const ScrollArea = { Root, Viewport, Content, Scrollbar, Thumb, Corner };
