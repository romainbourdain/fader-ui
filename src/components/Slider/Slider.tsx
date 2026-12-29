import { Slider as BaseSlider } from '@base-ui/react/slider';
import { createContext, use, type ComponentProps, type ReactNode } from 'react';
import styles from './Slider.module.css';

/** Turns one value into the text read out and shown (for example "-6 dB"). */
export type SliderFormatValue = (value: number, index: number) => string;

const FormatContext = createContext<SliderFormatValue | undefined>(undefined);

/** The accent material of the fill. */
export type SliderTone = 'teal' | 'coral' | 'orange' | 'lilac';

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export interface SliderRootProps extends Omit<ComponentProps<typeof BaseSlider.Root>, 'className' | 'orientation' | 'thumbAlignment'> {
  /**
   * Turns a value into text. The thumb reads it out (`aria-valuetext`) and `Slider.Value` shows it,
   * so both always say the same. Without it, the formatted number is used. In a range, also give
   * each thumb its own name with `getAriaLabel`, since the formatted text no longer says which end it is.
   */
  formatValue?: SliderFormatValue;
  /**
   * The accent material of the fill, between the minimum and the thumb (or the two thumbs).
   * @default 'orange'
   */
  tone?: SliderTone;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * Groups the parts of a slider: a horizontal instrument control that sets one value, or a range
 * with two thumbs, by sliding a thumb along a groove. Built on Base UI's Slider; the thumb stays
 * inside the groove at both ends.
 */
function Root({ formatValue, tone = 'orange', className, ...props }: SliderRootProps) {
  return (
    <FormatContext value={formatValue}>
      <BaseSlider.Root {...props} thumbAlignment="edge" data-tone={tone} className={merge(styles.root, className)} />
    </FormatContext>
  );
}

export interface SliderLabelProps extends Omit<ComponentProps<typeof BaseSlider.Label>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The slider's name. It labels every thumb unless a thumb has its own. */
function Label({ className, ...props }: SliderLabelProps) {
  return <BaseSlider.Label {...props} className={merge(styles.label, className)} />;
}

export interface SliderValueProps extends Omit<ComponentProps<typeof BaseSlider.Value>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The current value as text, through the root's `formatValue` when it has one. */
function Value({ className, children, ...props }: SliderValueProps) {
  const formatValue = use(FormatContext);
  const text =
    children ??
    (formatValue
      ? (_formatted: readonly string[], values: readonly number[]): ReactNode => values.map((v, i) => formatValue(v, i)).join(' – ')
      : undefined);
  return <BaseSlider.Value {...props} className={merge(styles.value, className)}>{text}</BaseSlider.Value>;
}

export interface SliderControlProps extends Omit<ComponentProps<typeof BaseSlider.Control>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The area that takes the pointer: the groove and the thumbs' travel. */
function Control({ className, ...props }: SliderControlProps) {
  return <BaseSlider.Control {...props} className={merge(styles.control, className)} />;
}

export interface SliderTrackProps extends Omit<ComponentProps<typeof BaseSlider.Track>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The groove: a sunken slot with a dark interior and a pale edge line. */
function Track({ className, ...props }: SliderTrackProps) {
  return <BaseSlider.Track {...props} className={merge(styles.track, className)} />;
}

export interface SliderIndicatorProps extends Omit<ComponentProps<typeof BaseSlider.Indicator>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The fill in the root's accent `tone`, from the minimum to the thumb, or between the two thumbs of a range. */
function Indicator({ className, ...props }: SliderIndicatorProps) {
  return <BaseSlider.Indicator {...props} className={merge(styles.indicator, className)} />;
}

export interface SliderThumbProps extends Omit<ComponentProps<typeof BaseSlider.Thumb>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A thumb: a small cream cap that slides along the groove and hosts the range input. Give each
 * thumb of a range its own name with `getAriaLabel` ("Minimum price", "Maximum price").
 */
function Thumb({ className, getAriaValueText, ...props }: SliderThumbProps) {
  const formatValue = use(FormatContext);
  return (
    <BaseSlider.Thumb
      {...props}
      getAriaValueText={getAriaValueText ?? (formatValue ? (_formatted, value, index) => formatValue(value, index) : undefined)}
      className={merge(styles.thumb, className)}
    />
  );
}

/**
 * A horizontal instrument slider, built from the fader's parts: a dark groove with a pale edge
 * line, a fill in one of the accent materials (orange by default) and a small cream thumb. Compose its parts:
 * `Slider.Root` > (`Slider.Label`, `Slider.Value`, `Slider.Control` > `Slider.Track` > (`Slider.Indicator`, `Slider.Thumb`)).
 */
export const Slider = { Root, Label, Value, Control, Track, Indicator, Thumb };
