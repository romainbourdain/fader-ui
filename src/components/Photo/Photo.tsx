import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactEventHandler,
  type ReactNode,
} from 'react';
import styles from './Photo.module.css';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

// A layout effect reads the image before the browser paints; on the server there is no image to read.
const useBeforePaint = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/** The shortest time between the starts of two switch-ons: at most three in any one second (WCAG 2.3.1). */
export const SWITCH_ON_INTERVAL = 1000 / 3;

export type PhotoVariant = 'print' | 'screen';
export type PhotoTape = 'top' | 'corners' | 'none';
export type PhotoTilt = 'none' | 'left' | 'right';
export type PhotoStatus = 'loading' | 'loaded' | 'error';

/** The image attributes that go to the `<img>`; everything else goes to the root. */
type ImageAttributes = Pick<
  ComponentProps<'img'>,
  'srcSet' | 'sizes' | 'loading' | 'decoding' | 'width' | 'height' | 'crossOrigin' | 'onLoad' | 'onError'
>;

export interface PhotoProps extends Omit<ComponentProps<'figure'>, 'children' | 'className' | keyof ImageAttributes>, ImageAttributes {
  /** The image's URL. The photo renders one native `<img>`; it never fetches, decodes or caches the image itself. */
  src: string;
  /**
   * What the picture shows, read by screen readers and shown in the window if the image fails. Describe the
   * picture, not its frame (never “photo of” or “TV screen”). `""` marks the image as decorative.
   */
  alt: string;
  /** Text under the picture: in the print's bottom margin, or below the screen. It names the figure. */
  caption?: ReactNode;
  /** `print` (default): a print on white paper held by tape. `screen`: the picture under fine horizontal scanlines. */
  variant?: PhotoVariant;
  /**
   * The window's width over its height. The image covers the window, centred, and is cropped to it. Defaults
   * to 1 for a print and 4 / 3 for a screen; pass the image's own ratio to avoid cropping.
   */
  ratio?: number;
  /** A print's tape: one strip across the `top` edge (default), a strip across each top corner, or `none`. Ignored on a screen. */
  tape?: PhotoTape;
  /** Turns a print a little to the `left` or `right`, as if pinned by hand. Not mirrored right to left. Ignored on a screen. */
  tilt?: PhotoTilt;
  /** Frames a screen in a thick ink bezel, so it stands out on any surface. Ignored on a print. */
  bezel?: boolean;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The image's status as the browser reports it: a decoded size means loaded; `decode()` settles the rest. */
function readComplete(img: HTMLImageElement, settle: (status: PhotoStatus) => void) {
  if (!img.complete) return;
  if (img.naturalWidth > 0) {
    settle('loaded');
    return;
  }
  // An image the browser cannot size (an SVG without width and height) still decodes; a broken one does not.
  if (typeof img.decode !== 'function' || !img.currentSrc) {
    settle('error');
    return;
  }
  img.decode().then(
    () => settle('loaded'),
    () => settle('error'),
  );
}

/**
 * An image the app supplies, shown as a physical object: a print on white paper held to the surface by tape,
 * or a picture on an old screen with fine horizontal scanlines. It takes the width it is given; everything
 * else follows from that width and `ratio`. It is not interactive: wrap it in a link to make it one.
 */
export function Photo({
  src,
  alt,
  caption,
  variant = 'print',
  ratio,
  tape = 'top',
  tilt = 'none',
  bezel = false,
  srcSet,
  sizes,
  loading,
  decoding,
  width,
  height,
  crossOrigin,
  onLoad,
  onError,
  className,
  ...props
}: PhotoProps) {
  const print = variant === 'print';
  const imgRef = useRef<HTMLImageElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const lastSwitchOn = useRef(-Infinity);
  // The src of an image that had already completed when the photo first saw it: its load event, which the
  // browser still fires afterwards, must not switch the screen on over a picture already shown.
  const completedSrc = useRef<string | null>(null);

  // The status belongs to one `src`: a new `src` starts loading again, in the same render.
  const [state, setState] = useState<{ src: string; status: PhotoStatus }>({ src, status: 'loading' });
  if (state.src !== src) setState({ src, status: 'loading' });
  const status = state.src === src ? state.status : 'loading';

  const hasCaption = caption !== undefined && caption !== null && caption !== false && caption !== '';

  const settle = (next: PhotoStatus) => setState((current) => (current.src === src ? { src, status: next } : current));

  // A cached or server-rendered image can finish before its events are listened to. It shows at once, and the
  // load event the browser may still fire for it does not switch a screen on: a picture already shown never
  // closes and reopens.
  useBeforePaint(() => {
    stopSwitchOn();
    const img = imgRef.current;
    if (!img) return;
    completedSrc.current = img.complete ? src : null;
    let current = true;
    readComplete(img, (next) => {
      if (current) setState((s) => (s.src === src ? { src, status: next } : s));
    });
    return () => {
      current = false;
    };
    // A new root element (a caption added or removed) is a new <img>: read it again.
  }, [src, hasCaption]);

  function stopSwitchOn() {
    windowRef.current?.removeAttribute('data-switch-on');
  }

  // Starts a switch-on, unless one started less than a third of a second ago: then the picture shows at once.
  // The attribute alternates between two values (two identical keyframes), so a new start restarts the animation.
  function switchOn() {
    const target = windowRef.current;
    if (!target) return;
    const now = performance.now();
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || now - lastSwitchOn.current < SWITCH_ON_INTERVAL) {
      stopSwitchOn();
      return;
    }
    lastSwitchOn.current = now;
    target.setAttribute('data-switch-on', target.getAttribute('data-switch-on') === 'a' ? 'b' : 'a');
  }

  const handleLoad: ReactEventHandler<HTMLImageElement> = (event) => {
    settle('loaded');
    const alreadyShown = completedSrc.current === src;
    completedSrc.current = null;
    if (!print && !alreadyShown) switchOn();
    onLoad?.(event);
  };

  const handleError: ReactEventHandler<HTMLImageElement> = (event) => {
    stopSwitchOn();
    settle('error');
    onError?.(event);
  };

  const windowRatio = ratio !== undefined && Number.isFinite(ratio) && ratio > 0 ? ratio : print ? 1 : 4 / 3;
  // Both are plain HTMLElements to a ref; a figure without a caption would add a grouping and no name.
  const Root = (hasCaption ? 'figure' : 'div') as 'figure';

  return (
    <Root
      {...props}
      className={merge(styles.root, className)}
      data-variant={variant}
      data-status={status}
      data-tape={print ? tape : undefined}
      data-tilt={print ? tilt : undefined}
      data-bezel={!print && bezel ? '' : undefined}
    >
      {print && <span className={styles.paper} aria-hidden />}
      {/* The tape is drawn in front of the picture (z-index), so it can come first and leave the frame last when there is no caption. */}
      {print && tape === 'top' && <span className={styles.tape} data-place="top" aria-hidden />}
      {print && tape === 'corners' && (
        <>
          <span className={styles.tape} data-place="left" aria-hidden />
          <span className={styles.tape} data-place="right" aria-hidden />
        </>
      )}
      <div className={styles.frame}>
        <div
          ref={windowRef}
          className={styles.window}
          style={{ '--_ratio': windowRatio } as CSSProperties}
          onAnimationEnd={stopSwitchOn}
        >
          <img
            ref={imgRef}
            className={styles.image}
            src={src}
            alt={alt}
            srcSet={srcSet}
            sizes={sizes}
            loading={loading}
            decoding={decoding}
            width={width}
            height={height}
            crossOrigin={crossOrigin}
            onLoad={handleLoad}
            onError={handleError}
            hidden={status === 'error'}
          />
          {/* A failed image is hidden from everyone; this visible copy of the alt takes its name over. */}
          {status === 'error' && alt !== '' && (
            <span className={styles.fallback} role="img" aria-label={alt}>
              {alt}
            </span>
          )}
        </div>
      </div>
      {hasCaption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </Root>
  );
}
