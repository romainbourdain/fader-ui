import { Progress as BaseProgress } from '@base-ui/react/progress';
import { createContext, use, type ComponentProps } from 'react';
import styles from './Progress.module.css';

/** Turns the value into the text read out and shown (for example "3 of 8 files"). */
export type ProgressFormatValue = (value: number) => string;

/** The accent material of the fill. */
export type ProgressTone = 'teal' | 'coral' | 'orange' | 'lilac';

interface ProgressContextValue {
  /** The root's `formatValue`, given the value clamped to the range; absent when there is none. */
  text?: ((value: number | null) => string | null) | undefined;
  indeterminate: boolean;
}

const ProgressContext = createContext<ProgressContextValue>({ indeterminate: false });

/** The dashes of the still indeterminate fill (shown under reduced motion): short enough that it never reads as full. */
const DASHES = 12;

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

export interface ProgressRootProps extends Omit<ComponentProps<typeof BaseProgress.Root>, 'className'> {
  /**
   * Turns the value into text. The progress bar reads it out (`aria-valuetext`) and `Progress.Value`
   * shows it, so both always say the same. It gets the value clamped to `min`–`max`, as the fill and
   * `aria-valuenow` do. Without it, the formatted number (a percentage by default) is used. While the
   * value is `null` (indeterminate) it is not called: the readout is empty and the label says the work
   * is in progress.
   */
  formatValue?: ProgressFormatValue;
  /**
   * The accent material of the fill.
   * @default 'orange'
   */
  tone?: ProgressTone;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * Groups the parts of a progress bar: an instrument that shows how far a task has gone, as an
 * accent fill along a dark groove. Built on Base UI's Progress; a `null` value makes it
 * indeterminate.
 */
function Root({ formatValue, tone = 'orange', className, getAriaValueText, min = 0, max = 100, ...props }: ProgressRootProps) {
  const indeterminate = props.value == null || !Number.isFinite(props.value);
  const text = formatValue
    ? (value: number | null) => (value == null || !Number.isFinite(value) ? null : formatValue(Math.min(Math.max(value, min), max)))
    : undefined;
  const ariaValueText = getAriaValueText ?? (text && !indeterminate ? (_formatted: string, value: number | null) => text(value) ?? '' : undefined);
  return (
    <ProgressContext value={{ text, indeterminate }}>
      <BaseProgress.Root
        {...props}
        min={min}
        max={max}
        getAriaValueText={ariaValueText}
        data-tone={tone}
        className={merge(styles.root, className)}
      />
    </ProgressContext>
  );
}

export interface ProgressLabelProps extends Omit<ComponentProps<typeof BaseProgress.Label>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The progress bar's name: say what is being done ("Uploading files"), which also tells an indeterminate bar's state. */
function Label({ className, ...props }: ProgressLabelProps) {
  return <BaseProgress.Label {...props} className={merge(styles.label, className)} />;
}

export interface ProgressValueProps extends Omit<ComponentProps<typeof BaseProgress.Value>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The current value as text, through the root's `formatValue` when it has one; empty while indeterminate. */
function Value({ className, children, ...props }: ProgressValueProps) {
  const { text } = use(ProgressContext);
  return (
    <BaseProgress.Value {...props} className={merge(styles.value, className)}>
      {children ?? (text ? (_formatted: string | null, value: number | null) => text(value) : undefined)}
    </BaseProgress.Value>
  );
}

export interface ProgressTrackProps extends Omit<ComponentProps<typeof BaseProgress.Track>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The groove: a sunken slot with a dark interior and a pale edge line, the same as the slider's. */
function Track({ className, ...props }: ProgressTrackProps) {
  return <BaseProgress.Track {...props} className={merge(styles.track, className)} />;
}

export interface ProgressIndicatorProps extends Omit<ComponentProps<typeof BaseProgress.Indicator>, 'className' | 'children'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * The fill in the root's accent `tone`, from the start to the value. While indeterminate, a short
 * segment travels along the groove; under reduced motion it is a still, dashed fill instead.
 */
function Indicator({ className, ...props }: ProgressIndicatorProps) {
  const { indeterminate } = use(ProgressContext);
  return (
    <BaseProgress.Indicator {...props} className={merge(styles.indicator, className)}>
      {indeterminate && Array.from({ length: DASHES }, (_, i) => <span key={i} className={styles.dash} />)}
    </BaseProgress.Indicator>
  );
}

/**
 * A horizontal instrument progress bar, built from the fader's parts: a dark groove with a pale
 * edge line and a fill in one of the accent materials (orange by default). Compose its parts:
 * `Progress.Root` > (`Progress.Label`, `Progress.Value`, `Progress.Track` > `Progress.Indicator`).
 */
export const Progress = { Root, Label, Value, Track, Indicator };
