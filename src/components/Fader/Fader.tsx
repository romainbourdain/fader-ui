import { Slider as BaseSlider } from '@base-ui/react/slider';
import { createContext, use, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import styles from './Fader.module.css';

/** Turns the value into the text read out and shown (for example "-6 dB"). */
export type FaderFormatValue = (value: number) => string;

const FormatContext = createContext<FaderFormatValue | undefined>(undefined);

/** The accent material of the fill. */
export type FaderTone = 'teal' | 'coral' | 'orange' | 'lilac';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

type BaseRootProps = ComponentProps<typeof BaseSlider.Root>;
type NumberRootProps = BaseSlider.Root.Props<number>;

export interface FaderRootProps
  extends Omit<BaseRootProps, 'className' | 'orientation' | 'thumbAlignment' | 'value' | 'defaultValue' | 'onValueChange' | 'onValueCommitted'>,
    Pick<NumberRootProps, 'value' | 'defaultValue' | 'onValueChange' | 'onValueCommitted'> {
  /**
   * Turns the value into text. The cap reads it out (`aria-valuetext`) and `Fader.Value` shows it,
   * so both always say the same. Without it, the formatted number is used.
   */
  formatValue?: FaderFormatValue;
  /**
   * The cap's size: `md` is about 2.5x the body text across the groove, `sm` about two thirds of
   * that. The travel is set apart, with the `--fader-fader-travel` token.
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /**
   * The accent material of the fill, from the minimum to the cap's index line. The cap stays cream.
   * @default 'orange'
   */
  tone?: FaderTone;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * Groups the parts of a fader: a vertical instrument control that sets one value by sliding a cap
 * along a groove, like a channel fader on a mixing desk. Built on Base UI's Slider, vertical, with
 * the cap kept over the groove at both ends. The travel of the index line is the
 * `--fader-fader-travel` token (12x the body text by default, never under `--fader-fader-travel-min`);
 * override it on the root or an ancestor.
 */
function Root({ formatValue, size = 'md', tone = 'orange', className, ...props }: FaderRootProps) {
  return (
    <FormatContext value={formatValue}>
      <BaseSlider.Root
        {...(props as BaseRootProps)}
        orientation="vertical"
        thumbAlignment="edge"
        data-size={size}
        data-tone={tone}
        className={merge(styles.root, className)}
      />
    </FormatContext>
  );
}

export interface FaderLabelProps extends Omit<ComponentProps<typeof BaseSlider.Label>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The fader's name, shown below it like a channel strip's label. It names the cap's range input. */
function Label({ className, ...props }: FaderLabelProps) {
  return <BaseSlider.Label {...props} className={merge(styles.label, className)} />;
}

export interface FaderValueProps extends Omit<ComponentProps<typeof BaseSlider.Value>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The current value as text, through the root's `formatValue` when it has one. */
function Value({ className, children, ...props }: FaderValueProps) {
  const formatValue = use(FormatContext);
  const text =
    children ??
    (formatValue ? (_formatted: readonly string[], values: readonly number[]): ReactNode => formatValue(values[0] ?? 0) : undefined);
  return <BaseSlider.Value {...props} className={merge(styles.value, className)}>{text}</BaseSlider.Value>;
}

export interface FaderControlProps extends Omit<ComponentProps<typeof BaseSlider.Control>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * The area that takes the pointer: the groove, the cap's travel and the scale beside them. The
 * focus ring is drawn round all of it while the cap has keyboard focus.
 */
function Control({ className, ...props }: FaderControlProps) {
  return <BaseSlider.Control {...props} className={merge(styles.control, className)} />;
}

export interface FaderScaleProps extends Omit<ComponentProps<'div'>, 'className' | 'children'> {
  /**
   * How many major ticks, both ends included, spread evenly over the travel.
   * @default 5
   */
  majorTicks?: number;
  /**
   * How many minor ticks between two major ticks.
   * @default 4
   */
  minorTicks?: number;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

type TickStyle = CSSProperties & { '--_at': number };

/**
 * The scale printed beside the groove, on its inline-start side: major and minor ticks where the
 * cap's index line is for those values, "+" at the maximum end and "−" at the minimum end. It is
 * decorative (the value is read out by the cap); leave it out for a fader without a scale.
 */
function Scale({ majorTicks = 5, minorTicks = 4, className, ...props }: FaderScaleProps) {
  const majors = Math.max(2, Math.round(majorTicks));
  const step = Math.max(0, Math.round(minorTicks)) + 1;
  const count = (majors - 1) * step;
  const ticks = Array.from({ length: count + 1 }, (_, i) => ({ at: i / count, major: i % step === 0 }));
  return (
    <div {...props} aria-hidden="true" className={merge(styles.scale, className)}>
      {ticks.map(({ at, major }) => (
        <span key={at} className={styles.tick} data-major={major || undefined} style={{ '--_at': at } as TickStyle} />
      ))}
      <span className={styles.mark} style={{ '--_at': 1 } as TickStyle}>
        +
      </span>
      <span className={styles.mark} style={{ '--_at': 0 } as TickStyle}>
        −
      </span>
    </div>
  );
}

export interface FaderTrackProps extends Omit<ComponentProps<typeof BaseSlider.Track>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The groove: a long, deeply sunken slot with a dark interior and a pale edge line. */
function Track({ className, ...props }: FaderTrackProps) {
  return <BaseSlider.Track {...props} className={merge(styles.track, className)} />;
}

export interface FaderIndicatorProps extends Omit<ComponentProps<typeof BaseSlider.Indicator>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The fill, in the root's accent `tone`, from the minimum end of the groove to the cap's index line. */
function Indicator({ className, ...props }: FaderIndicatorProps) {
  return <BaseSlider.Indicator {...props} className={merge(styles.indicator, className)} />;
}

export interface FaderThumbProps extends Omit<ComponentProps<typeof BaseSlider.Thumb>, 'className' | 'children'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * The cap: a raised cream block across the groove, with a dish and an index line that marks the
 * value against the scale. It hosts the range input; without a `Fader.Label`, name it with
 * `aria-label` or `getAriaLabel`.
 */
function Thumb({ className, getAriaValueText, ...props }: FaderThumbProps) {
  const formatValue = use(FormatContext);
  return (
    <BaseSlider.Thumb
      {...props}
      getAriaValueText={getAriaValueText ?? (formatValue ? (_formatted, value) => formatValue(value) : undefined)}
      className={merge(styles.thumb, className)}
    >
      <span aria-hidden="true" className={styles.index} />
    </BaseSlider.Thumb>
  );
}

/**
 * A vertical channel fader: a cream cap sliding along a dark groove with an accent fill, beside a
 * printed scale. Compose its parts:
 * `Fader.Root` > (`Fader.Control` > (`Fader.Scale`, `Fader.Track` > (`Fader.Indicator`, `Fader.Thumb`)), `Fader.Label`, `Fader.Value`).
 */
export const Fader = { Root, Label, Value, Control, Scale, Track, Indicator, Thumb };
