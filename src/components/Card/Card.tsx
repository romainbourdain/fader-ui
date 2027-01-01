import { useRender } from '@base-ui/react/use-render';
import { createContext, isValidElement, useCallback, useContext, useId, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentProps, Ref } from 'react';
import styles from './Card.module.css';

export type CardVariant = 'glass' | 'module' | 'flat';
export type CardTone = 'cream' | 'ink' | 'teal' | 'coral' | 'orange' | 'lilac';
/** The hues of a flat colour card: the four accents. */
export type CardFlatTone = 'teal' | 'coral' | 'orange' | 'lilac';

const FLAT_TONES: readonly string[] = ['teal', 'coral', 'orange', 'lilac'] satisfies readonly (CardFlatTone & CardTone)[];

interface CardContextValue {
  variant: CardVariant;
  /** Ids the Title and Description take unless given their own, so a server render already links them. */
  defaultTitleId: string;
  defaultDescriptionId: string;
  setTitleId: (id: string | undefined) => void;
  setDescriptionId: (id: string | undefined) => void;
  descriptionId: string | undefined;
  setInteractive: (interactive: boolean) => void;
}

const CardContext = createContext<CardContextValue | null>(null);

function join(own: string | undefined, extra: string | undefined): string | undefined {
  return extra ? `${own} ${extra}` : own;
}

// The library build keeps `process.env.NODE_ENV` (Vite library mode) for the consumer's bundler to
// replace, as Base UI's own build does.
declare const process: { env: { NODE_ENV?: string } };

/** A development-only warning for unsupported compositions. */
function warn(message: string): void {
  if (process.env.NODE_ENV !== 'production') console.warn(`fader-ui Card: ${message}`);
}

/** Elements that may carry a name (ARIA 1.2 prohibits naming a plain `div`). */
const NAMEABLE = "section, article, [role]:not([role='none'], [role='presentation'], [role='generic'])";
const NAMEABLE_ROLES = new Set(['none', 'presentation', 'generic']);

/** A first guess from the props, so a server render is already right for `<section />` and `<article />`. */
function nameableFromProps(render: unknown, role: string | undefined): boolean {
  if (role) return !NAMEABLE_ROLES.has(role);
  if (!isValidElement<{ role?: string }>(render)) return false;
  if (render.props.role) return !NAMEABLE_ROLES.has(render.props.role);
  return render.type === 'section' || render.type === 'article';
}

type RenderProp = useRender.RenderProp;

/** A glass card or a module: a module takes any of the six tones. */
interface CardRootSurfaceProps {
  /**
   * `glass` (default): the everyday frosted surface. `module`: an opaque hardware panel that hosts
   * instruments. `flat`: one flat colour with near-black text, for a short text that deserves a colour;
   * it holds text and links only, and is never nested.
   */
  variant?: 'glass' | 'module';
  /**
   * Ignored on glass, which has no tones. On a module, its material: a neutral (`cream`, `ink`) or an
   * accent (`teal`, `coral`, `orange`, `lilac`); without it, a module is cream, the default neutral. On a
   * flat card, its hue: one of the four accents only, orange without it (the types refuse a neutral; from
   * untyped code it falls back to orange). Every tone keeps its identity in both themes; ink is a step
   * lighter in the dark theme, so that it stands off the canvas. Keep accents to about one module in
   * three, never put two modules or two flat cards of the same accent next to each other, and show at
   * most two accents in a view: a flat card counts as one.
   */
  tone?: CardTone;
}

/** A flat colour card: its hue is one of the four accents. */
interface CardRootFlatProps {
  /** `flat`: one flat colour with near-black text, for a short text that deserves a colour. */
  variant: 'flat';
  /** The card's hue: one of the four accents, orange without it. A neutral is not a flat colour. */
  tone?: CardFlatTone;
}

interface CardRootOwnProps extends Omit<ComponentProps<'div'>, 'className'> {
  /**
   * The element to render instead of a `div`, such as `<section />` for a major part of a page or
   * `<article />` for a self-contained item in a feed. The card is then named by its Title.
   */
  render?: RenderProp;
  /**
   * Where the focus ring of an interactive glass or flat card is drawn. `outside` (default) is offset from
   * the card's edge; `inset` draws it just inside the edge, for cards that sit closer together than
   * the ring's width or flush with a scroll container's edge, where it would overlap or be clipped.
   */
  focusRing?: 'outside' | 'inset';
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * The props of `Card.Root`. They are a union on `variant`, so that a flat card's `tone` is checked as one
 * of the four accents where it is written.
 */
export type CardRootProps = (CardRootSurfaceProps | CardRootFlatProps) & CardRootOwnProps;

/**
 * A card groups related content on one surface: a title, the content and an optional footer. It is
 * frosted glass by default; `variant="module"` makes it an opaque hardware panel for instruments, and
 * `variant="flat"` one flat colour for a text. It is a plain `div`, not a landmark, unless rendered as
 * `section` or `article`.
 */
function CardRoot({ variant = 'glass', tone, focusRing = 'outside', render, className, ref, ...props }: CardRootProps) {
  const parent = useContext(CardContext);
  // The first render (on the server too) assumes a Title and a Description with the default ids;
  // they register their real ids once mounted, and the references are dropped if they are absent.
  // Until hydration, a missing part (or a Title given its own id) leaves a reference to an id that
  // does not exist, which assistive technology ignores.
  const baseId = useId();
  const defaultTitleId = `${baseId}title`;
  const defaultDescriptionId = `${baseId}description`;
  const [titleId, setTitleIdState] = useState<string | undefined>(defaultTitleId);
  const [descriptionId, setDescriptionIdState] = useState<string | undefined>(defaultDescriptionId);
  const registered = useRef({ title: false, description: false });
  const setTitleId = useCallback((id: string | undefined) => {
    registered.current.title = id !== undefined;
    setTitleIdState(id);
  }, []);
  const setDescriptionId = useCallback((id: string | undefined) => {
    registered.current.description = id !== undefined;
    setDescriptionIdState(id);
  }, []);
  // Children's layout effects run first, so by now a mounted Title or Description has registered.
  useLayoutEffect(() => {
    if (!registered.current.title) setTitleIdState(undefined);
    if (!registered.current.description) setDescriptionIdState(undefined);
  }, []);
  const [interactive, setInteractive] = useState(false);
  const [nameable, setNameable] = useState(() => nameableFromProps(render, props.role));
  const element = useRef<HTMLElement>(null);

  // Glass needs a backdrop to frost, and translucency breaks the instrument look (card spec, *Nesting*).
  const glassInModule = variant === 'glass' && parent?.variant === 'module';
  useLayoutEffect(() => {
    if (glassInModule) warn('a glass card inside a module is not supported; subdivide the module with wells instead.');
  }, [glassInModule]);

  // A flat colour card sits on the canvas: it is placed in no card and holds none (card spec, *Nesting*).
  const flatNested = parent !== null && (variant === 'flat' || parent.variant === 'flat');
  useLayoutEffect(() => {
    if (flatNested) warn('a flat card is never nested: it is not placed inside a card or a module, and it holds no card.');
  }, [flatNested]);

  // A flat card always has a hue: orange, the default accent, unless `tone` names one of the four accents.
  const flatTone = tone !== undefined && FLAT_TONES.includes(tone) ? tone : 'orange';
  const flatToneIgnored = variant === 'flat' && tone !== undefined && flatTone !== tone;
  useLayoutEffect(() => {
    if (flatToneIgnored) warn('a flat card takes one of the four accents (teal, coral, orange, lilac); it falls back to orange.');
  }, [flatToneIgnored]);
  const linked = interactive && variant !== 'module';

  // The rendered element is only known once mounted when `render` is a function or a component.
  const role = props.role;
  useLayoutEffect(() => {
    setNameable(element.current?.matches(NAMEABLE) ?? false);
  }, [render, role]);

  const nested = variant === 'glass' && parent?.variant === 'glass';
  const context: CardContextValue = {
    variant,
    defaultTitleId,
    defaultDescriptionId,
    setTitleId,
    setDescriptionId,
    descriptionId,
    setInteractive,
  };

  const rendered = useRender({
    render,
    ref: ref ? [element, ref as Ref<HTMLElement>] : element,
    props: {
      // A consumer's own aria-label (or aria-labelledby, spread below) takes precedence.
      'aria-labelledby': nameable && !props['aria-label'] ? titleId : undefined,
      ...props,
      'data-variant': variant,
      'data-tone': variant === 'module' ? tone : variant === 'flat' ? flatTone : undefined,
      'data-nested': nested ? '' : undefined,
      'data-interactive': linked ? '' : undefined,
      'data-focus-ring': linked ? focusRing : undefined,
      className: join(styles.root, className),
    },
  });

  return <CardContext value={context}>{rendered}</CardContext>;
}

export interface CardPartProps extends Omit<ComponentProps<'div'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The top row of a card: the Title and Description at the start, the Aside at the end. */
function CardHeader({ className, ...props }: CardPartProps) {
  return <div {...props} className={join(styles.header, className)} />;
}

export interface CardTitleProps extends Omit<ComponentProps<'h3'>, 'className'> {
  /** The heading element, `h3` by default. Pass another level (`<h2 />`) to fit the page outline. */
  render?: RenderProp;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The card's heading, `h3` by default. A card rendered as `section` or `article` is named by it. */
function CardTitle({ render, className, id, ref, ...props }: CardTitleProps) {
  const card = useContext(CardContext);
  const generated = useId();
  const titleId = id ?? card?.defaultTitleId ?? generated;
  const setTitleId = card?.setTitleId;
  useLayoutEffect(() => {
    setTitleId?.(titleId);
    return () => setTitleId?.(undefined);
  }, [setTitleId, titleId]);

  return useRender({
    render,
    defaultTagName: 'h3',
    ref: ref as Ref<HTMLElement> | undefined,
    props: { ...props, id: titleId, className: join(styles.title, className) },
  });
}

export interface CardLinkProps extends Omit<ComponentProps<'a'>, 'className'> {
  /** The element to render instead of an `a`, such as a router's link component. */
  render?: RenderProp;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * Makes a glass or flat card open something: put it inside the Title, around the title text. Its hit area
 * covers the whole card, and other controls in the card stay above it. The card's text can then no
 * longer be selected with the pointer, so cards whose text people copy should use a plain link in
 * the footer instead. Inside a module it stays a plain link in the title (modules are never interactive).
 */
function CardLink({ render, className, ref, ...props }: CardLinkProps) {
  const card = useContext(CardContext);
  const variant = card?.variant;
  const setInteractive = card?.setInteractive;
  const stretched = variant === 'glass' || variant === 'flat';
  useLayoutEffect(() => {
    if (variant === 'module') {
      warn('Card.Link is not supported inside a module (modules are never interactive); it renders as a plain link.');
      return undefined;
    }
    setInteractive?.(true);
    return () => setInteractive?.(false);
  }, [variant, setInteractive]);

  return useRender({
    render,
    defaultTagName: 'a',
    ref: ref as Ref<HTMLElement> | undefined,
    props: {
      'aria-describedby': stretched ? card?.descriptionId : undefined,
      ...props,
      'data-stretched': stretched ? '' : undefined,
      className: join(styles.link, className),
    },
  });
}

export interface CardDescriptionProps extends Omit<ComponentProps<'p'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** One or two muted lines under the title. An interactive card's link is described by it. */
function CardDescription({ className, id, ...props }: CardDescriptionProps) {
  const card = useContext(CardContext);
  const generated = useId();
  const descriptionId = id ?? card?.defaultDescriptionId ?? generated;
  const setDescriptionId = card?.setDescriptionId;
  useLayoutEffect(() => {
    setDescriptionId?.(descriptionId);
    return () => setDescriptionId?.(undefined);
  }, [setDescriptionId, descriptionId]);

  return <p {...props} id={descriptionId} className={join(styles.description, className)} />;
}

/**
 * The top-end slot of the header, aligned with the title's first line: a status (an LED, a switch,
 * a badge) or a single action. Its content brings its own name; colour alone never carries the status.
 */
function CardAside({ className, ...props }: CardPartProps) {
  return <div {...props} className={join(styles.aside, className)} />;
}

/**
 * The card's content. On glass: text, fields, lists or a nested card. On a module: instruments, legends
 * and short captions, never paragraphs. On a flat card: text and links. It grows to fill the card.
 */
function CardBody({ className, ...props }: CardPartProps) {
  return <div {...props} className={join(styles.body, className)} />;
}

/**
 * The bottom row, in muted caption text. On a module, put a name (in `<strong>`, shown in body
 * semibold) at the start and a caption at the end; on glass, a caption or actions, aligned to the end.
 */
function CardFooter({ className, ...props }: CardPartProps) {
  return <div {...props} className={join(styles.footer, className)} />;
}

/** A card's parts: `Root`, `Header`, `Title`, `Link`, `Description`, `Aside`, `Body` and `Footer`. */
export const Card = {
  Root: CardRoot,
  Header: CardHeader,
  Title: CardTitle,
  Link: CardLink,
  Description: CardDescription,
  Aside: CardAside,
  Body: CardBody,
  Footer: CardFooter,
};
