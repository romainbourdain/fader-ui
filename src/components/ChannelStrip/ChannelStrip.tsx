import { useRender } from '@base-ui/react/use-render';
import { createContext, useCallback, useContext, useId, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode, Ref } from 'react';
import { Card, type CardRootProps, type CardTone } from '../Card';
import styles from './ChannelStrip.module.css';

function join(own: string | undefined, extra: string | undefined): string | undefined {
  return extra ? `${own} ${extra}` : own;
}

// The library build keeps `process.env.NODE_ENV` (Vite library mode) for the consumer's bundler to
// replace, as Base UI's own build does.
declare const process: { env: { NODE_ENV?: string } };

/** A development-only warning for a strip or light that would leave assistive technology nothing to read. */
function warn(message: string): void {
  if (process.env.NODE_ENV !== 'production') console.warn(`fader-ui ChannelStrip: ${message}`);
}

interface ChannelStripContextValue {
  /** The id the Name takes unless given its own, so a server render already names the strip. */
  defaultNameId: string;
  setNameId: (id: string | undefined) => void;
}

const ChannelStripContext = createContext<ChannelStripContextValue | null>(null);

export interface ChannelStripRootProps extends Omit<CardRootProps, 'variant' | 'focusRing' | 'role'> {
  /**
   * The panel's material, as on a Card module: a neutral (`cream`, `ink`) or an accent (`teal`,
   * `coral`, `orange`, `lilac`). Without it, cream in both themes. The instruments keep their own looks.
   */
  tone?: CardTone;
  /**
   * The element to render instead of a `div`. The strip stays a group named by its `ChannelStrip.Name`
   * whatever the element.
   */
  render?: useRender.RenderProp;
}

/**
 * One channel of a mixing desk: a tall, narrow Card module that lays out the instruments for one source
 * (knobs, keys, lights, a fader beside its meter) and its name at the bottom, so that strips side by side
 * read as a mixer. It is a group named by its `ChannelStrip.Name`. It adds no control or value of its
 * own: the consumer places each instrument, with its own props, in a section.
 */
function ChannelStripRoot({ className, 'aria-labelledby': labelledBy, ...props }: ChannelStripRootProps) {
  // The first render (on the server too) assumes a Name with the default id; it registers its real id
  // once mounted, and the reference is dropped (with a warning) if there is none.
  const baseId = useId();
  const defaultNameId = `${baseId}name`;
  const [nameId, setNameIdState] = useState<string | undefined>(defaultNameId);
  const registered = useRef(false);
  const setNameId = useCallback((id: string | undefined) => {
    registered.current = id !== undefined;
    setNameIdState(id);
  }, []);
  // Children's layout effects run first, so by now a mounted Name has registered.
  useLayoutEffect(() => {
    if (registered.current) return;
    setNameIdState(undefined);
    warn('a strip needs a ChannelStrip.Name, which names its group (without it, every "Mute" key sounds the same).');
  }, []);

  return (
    <ChannelStripContext value={{ defaultNameId, setNameId }}>
      <Card.Root
        {...props}
        variant="module"
        role="group"
        // A consumer's own aria-labelledby, or aria-label, takes precedence over the Name.
        aria-labelledby={labelledBy ?? (props['aria-label'] ? undefined : nameId)}
        className={[styles.root, className].filter(Boolean).join(' ')}
      />
    </ChannelStripContext>
  );
}

export interface ChannelStripSectionProps extends Omit<ComponentProps<'div'>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The knobs (gain, tone, pan…), one per line, each with its `Knob.Label` under it. A plain container. */
function ChannelStripKnobs({ className, ...props }: ChannelStripSectionProps) {
  return <div {...props} className={join(`${styles.section} ${styles.knobs}`, className)} />;
}

/**
 * The keys (mute, solo, record arm…), one per line and centred. Wrap two short keys in a row of your
 * own to set them side by side; give a key that shows a single letter an `aria-label` starting with it.
 */
function ChannelStripKeys({ className, ...props }: ChannelStripSectionProps) {
  return <div {...props} className={join(`${styles.section} ${styles.keys}`, className)} />;
}

/** A row of `ChannelStrip.Light` items, a light's width apart; they wrap when they do not fit. */
function ChannelStripLights({ className, ...props }: ChannelStripSectionProps) {
  return <div {...props} className={join(`${styles.section} ${styles.lights}`, className)} />;
}

export interface ChannelStripLightProps extends Omit<ComponentProps<'div'>, 'className'> {
  /**
   * The short text shown under the light ("Clip"). It is hidden from assistive technology: give the
   * `Led` a `label` that starts with it and says the state ("Clip: on").
   */
  caption: ReactNode;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * One light item: the consumer's `Led` (children) centred over a caption. The caption is visible
 * text only; the light's own label is what a screen reader reads, once.
 */
function ChannelStripLight({ caption, className, children, ref, ...props }: ChannelStripLightProps) {
  const element = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    // The caption is hidden, so an unnamed (decorative) light would leave nothing to read.
    if (!element.current?.querySelector('[aria-label], [aria-labelledby]')) {
      warn('the light in a ChannelStrip.Light needs a name: give the Led a label that starts with the caption and says the state ("Clip: on").');
    }
  }, []);

  return useRender({
    defaultTagName: 'div',
    ref: ref ? [element, ref as Ref<HTMLElement>] : element,
    props: {
      ...props,
      className: join(styles.light, className),
      children: (
        <>
          {children}
          <span aria-hidden="true" className={styles.caption}>
            {caption}
          </span>
        </>
      ),
    },
  });
}

/**
 * The level: a `Fader` at the inline start and one or more vertical `LevelMeter` bars (two for a stereo
 * channel) beside it, placed so that the fader's minimum and the meter's lowest segment sit on one
 * line. Name each meter with `aria-label` ("Level"), and give it no visible label or readout here.
 */
function ChannelStripLevel({ className, ...props }: ChannelStripSectionProps) {
  return <div {...props} className={join(`${styles.section} ${styles.level}`, className)} />;
}

export interface ChannelStripNameProps extends Omit<ComponentProps<'div'>, 'className'> {
  /**
   * The element to render instead of a `div`, such as `<h3 />` for heading navigation. The strip is
   * named by it in any case.
   */
  render?: useRender.RenderProp;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * The channel's name at the foot of the strip, in the panel-title role: plain text, or an
 * `EmbossedLabel` for a hand-labelled look. It names the strip's group. It always takes two lines'
 * height, so one- and two-line names keep the faders of a row aligned.
 */
function ChannelStripName({ render, className, id, ref, ...props }: ChannelStripNameProps) {
  const strip = useContext(ChannelStripContext);
  const generated = useId();
  const nameId = id ?? strip?.defaultNameId ?? generated;
  const setNameId = strip?.setNameId;
  useLayoutEffect(() => {
    setNameId?.(nameId);
    return () => setNameId?.(undefined);
  }, [setNameId, nameId]);

  return useRender({
    render,
    defaultTagName: 'div',
    ref: ref as Ref<HTMLElement> | undefined,
    props: { ...props, id: nameId, className: join(`${styles.section} ${styles.name}`, className) },
  });
}

/**
 * A mixing-desk channel, as compound parts: `ChannelStrip.Root` (the module panel, a named group) holding,
 * from top to bottom, `Knobs`, `Keys`, `Lights` (of `Light` items), `Level` and `Name`. Every section but
 * the Name is optional; an engraved line runs between two sections that are both present.
 */
export const ChannelStrip = {
  Root: ChannelStripRoot,
  Knobs: ChannelStripKnobs,
  Keys: ChannelStripKeys,
  Lights: ChannelStripLights,
  Light: ChannelStripLight,
  Level: ChannelStripLevel,
  Name: ChannelStripName,
};
