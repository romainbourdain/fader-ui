import { Slider as BaseSlider } from '@base-ui/react/slider';
import {
  createContext,
  use,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from 'react';
import styles from './Knob.module.css';

/** Turns the value into the text read out and shown (for example "-6 dB"). */
export type KnobFormatValue = (value: number) => string;

/** The details Base UI gives with every value change: `reason` is `drag`, `keyboard` or `input-change`. */
export type KnobChangeEventDetails = BaseSlider.Root.ChangeEventDetails;
/** The details given when a change is committed (end of a drag, a key press or an input change). */
export type KnobCommitEventDetails = BaseSlider.Root.CommitEventDetails;

export type KnobSize = 'sm' | 'md' | 'lg';
/** The cap's metal: pale brushed aluminium with an ink pointer, or a dark, nearly matte metal with a pale pointer. */
export type KnobFinish = 'aluminium' | 'dark';

/** CSS px of pointer travel (up plus right) that sweeps the whole range, whatever the knob's size. */
const DRAG_SPAN = 200;
/** The scale's arc: 270°, centred on the top, the minimum at the lower left. */
const ARC = 270;
const START = -ARC / 2;
/** A major tick every eighth of a turn, with three minor ticks between majors. */
const TICK_STEP = 45 / 4;
const TICKS = Array.from({ length: ARC / TICK_STEP + 1 }, (_, i) => ({ angle: START + i * TICK_STEP, major: i % 4 === 0 }));

interface KnobContextValue {
  value: number;
  min: number;
  max: number;
  step: number;
  formatValue: KnobFormatValue | undefined;
  /** Applies a dragged value the way Base UI applies its own: returns false when the consumer cancels it. */
  change: (value: number, details: KnobChangeEventDetails) => boolean;
  commit: ((value: number, details: KnobCommitEventDetails) => void) | undefined;
  setDragging: (dragging: boolean) => void;
}

const KnobContext = createContext<KnobContextValue | null>(null);

function useKnob(part: string): KnobContextValue {
  const context = use(KnobContext);
  if (!context) throw new Error(`Knob.${part} must be inside Knob.Root.`);
  return context;
}

const merge = (own: string | undefined, className: string | undefined) => (className ? `${own} ${className}` : own);

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const decimals = (n: number) => (Number.isInteger(n) ? 0 : (String(n).split('.')[1]?.length ?? 0));

/** The nearest step from the minimum, without floating-point noise. */
function snap(value: number, min: number, max: number, step: number): number {
  const snapped = min + Math.round((value - min) / step) * step;
  return clamp(Number(snapped.toFixed(Math.max(decimals(step), decimals(min)))), min, max);
}

/** The pointer's angle for a value: from -135° at the minimum to 135° at the maximum, clockwise. */
function knobAngle(value: number, min: number, max: number): number {
  if (max <= min) return START;
  return START + (ARC * (clamp(value, min, max) - min)) / (max - min);
}

/** Change details shaped like Base UI's own, so a drag reads like a Base UI slider drag. */
function dragDetails(event: PointerEvent): KnobChangeEventDetails {
  let canceled = false;
  let propagation = false;
  return {
    reason: 'drag',
    event,
    trigger: undefined,
    activeThumbIndex: 0,
    cancel() {
      canceled = true;
    },
    allowPropagation() {
      propagation = true;
    },
    get isCanceled() {
      return canceled;
    },
    get isPropagationAllowed() {
      return propagation;
    },
  };
}

export interface KnobRootProps
  extends Omit<
    ComponentProps<typeof BaseSlider.Root>,
    | 'className'
    | 'value'
    | 'defaultValue'
    | 'onValueChange'
    | 'onValueCommitted'
    | 'orientation'
    | 'thumbAlignment'
    | 'thumbCollisionBehavior'
    | 'minStepsBetweenValues'
  > {
  /** The value, for a controlled knob. */
  value?: number;
  /** The value when first rendered, for an uncontrolled knob. Defaults to `min`. */
  defaultValue?: number;
  /**
   * Called each time the value changes: while dragging (reason `drag`, with the pointer event), on
   * each key press (reason `keyboard`) and when assistive technology sets the range input (reason
   * `input-change`). Call `eventDetails.cancel()` to keep the current value.
   */
  onValueChange?: (value: number, eventDetails: KnobChangeEventDetails) => void;
  /** Called once when a drag ends, only if it changed the value, and after each key press or input change that did. */
  onValueCommitted?: (value: number, eventDetails: KnobCommitEventDetails) => void;
  /**
   * `sm`: a cap about 2.5x body text across, with major ticks only. `md` (default): about 5x. `lg`:
   * about 7x, for a knob that anchors its module: with its scale it should span about three fifths of
   * the module's width.
   */
  size?: KnobSize;
  /**
   * The cap's metal. `aluminium` (default): pale brushed metal with an ink pointer, which holds on every
   * surface. `dark`: a dark, nearly matte metal with a pale pointer, for pale and accent panels, where it
   * anchors the module; its collar carries a pale edge line, so it also holds on dark surfaces.
   */
  finish?: KnobFinish;
  /**
   * Turns the value into text. The dial reads it out (`aria-valuetext`) and `Knob.Value` shows it,
   * so both always say the same. Without it, the formatted number is used.
   */
  formatValue?: KnobFormatValue;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * Groups the parts of a knob: a rotary instrument control that sets one value in a range. Built on
 * Base UI's Slider, which gives it the slider role, keyboard input and form value; dragging the
 * dial up or right turns it up, down or left turns it down.
 */
function Root({
  value: valueProp,
  defaultValue,
  onValueChange,
  onValueCommitted,
  min = 0,
  max = 100,
  step = 1,
  size = 'md',
  finish = 'aluminium',
  formatValue,
  className,
  ...props
}: KnobRootProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue ?? min);
  const [dragging, setDragging] = useState(false);
  const controlled = valueProp !== undefined;
  const value = clamp(controlled ? valueProp : uncontrolled, min, max);

  // Base UI's slider is controlled by this value, so keys (through Base UI) and drags (through the
  // dial) both land here, and a consumer's cancel() keeps the value in both cases.
  const change = (next: number, details: KnobChangeEventDetails) => {
    onValueChange?.(next, details);
    if (details.isCanceled) return false;
    if (!controlled) setUncontrolled(next);
    return true;
  };

  return (
    <KnobContext value={{ value, min, max, step, formatValue, change, commit: onValueCommitted, setDragging }}>
      <BaseSlider.Root
        {...props}
        value={value}
        min={min}
        max={max}
        step={step}
        onValueChange={change}
        onValueCommitted={onValueCommitted}
        data-size={size}
        data-finish={finish}
        data-dragging={dragging ? '' : undefined}
        className={merge(styles.root, className)}
      />
    </KnobContext>
  );
}

export interface KnobLabelProps extends Omit<ComponentProps<typeof BaseSlider.Label>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The knob's visible name, below the dial. It names the dial for assistive technology. */
function Label({ className, ...props }: KnobLabelProps) {
  return <BaseSlider.Label {...props} className={merge(styles.label, className)} />;
}

export interface KnobValueProps extends Omit<ComponentProps<typeof BaseSlider.Value>, 'className'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The current value as text, next to the label, through the root's `formatValue` when it has one. */
function Value({ className, children, ...props }: KnobValueProps) {
  const { formatValue } = useKnob('Value');
  const text =
    children ?? (formatValue ? (_formatted: readonly string[], values: readonly number[]): ReactNode => formatValue(values[0] ?? 0) : undefined);
  return (
    <BaseSlider.Value {...props} className={merge(styles.value, className)}>
      {text}
    </BaseSlider.Value>
  );
}

export interface KnobDialProps extends Omit<ComponentProps<typeof BaseSlider.Thumb>, 'className' | 'children' | 'render' | 'index'> {
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** A pointer event as Base UI passes it to the thumb's handlers. */
type DialPointerEvent = Parameters<NonNullable<KnobDialProps['onPointerDown']>>[0];

interface Drag {
  pointerId: number;
  input: HTMLInputElement;
  x: number;
  y: number;
  /** The dragged value before snapping to the step, kept inside the range so there is no dead zone. */
  raw: number;
  start: number;
  current: number;
}

/**
 * The dial: a tick scale printed round a dark collar, and in it a raised metal cap, in the root's
 * `finish`, whose pointer shows the value. It hosts Base UI's range input (the focusable slider); give
 * it `aria-label` when the knob has no `Knob.Label`.
 */
function Dial({ className, style, getAriaValueText, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture, ...props }: KnobDialProps) {
  const { value, min, max, step, formatValue, change, commit, setDragging } = useKnob('Dial');
  const drag = useRef<Drag | null>(null);

  // A consumer's pointer handlers run first; preventing the default on press keeps the knob from grabbing.
  const start = (event: DialPointerEvent) => {
    onPointerDown?.(event);
    const input = event.currentTarget.querySelector('input');
    // One pointer turns the knob at a time: a second finger does not take over a drag in progress.
    if (drag.current || event.defaultPrevented || event.button !== 0 || !input || input.disabled) return;
    // No text selection or native focus change: grab the knob without changing its value, and focus
    // the range input as Base UI's slider control does, without showing the focus ring.
    event.preventDefault();
    input.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
    drag.current = { pointerId: event.pointerId, input, x: event.clientX, y: event.clientY, raw: value, start: value, current: value };
    setDragging(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const move = (event: DialPointerEvent) => {
    onPointerMove?.(event);
    const current = drag.current;
    if (!current || event.pointerId !== current.pointerId) return;
    // Right and up both turn it up, and add up; screen y grows downwards.
    const travel = event.clientX - current.x - (event.clientY - current.y);
    current.x = event.clientX;
    current.y = event.clientY;
    // A knob disabled mid-drag stops turning; the travel is still tracked, so re-enabling it does not jump.
    if (current.input.disabled) return;
    current.raw = clamp(current.raw + (travel / DRAG_SPAN) * (max - min), min, max);
    const next = snap(current.raw, min, max, step);
    if (next !== current.current && change(next, dragDetails(event.nativeEvent))) current.current = next;
  };

  const end = (event: DialPointerEvent) => {
    const current = drag.current;
    if (!current || event.pointerId !== current.pointerId) return;
    drag.current = null;
    setDragging(false);
    if (current.current !== current.start) commit?.(current.current, { reason: 'drag', event: event.nativeEvent });
  };

  return (
    <BaseSlider.Thumb
      {...props}
      getAriaValueText={getAriaValueText ?? (formatValue ? (_formatted, v) => formatValue(v) : undefined)}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={(event) => {
        onPointerUp?.(event);
        end(event);
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        end(event);
      }}
      onLostPointerCapture={(event) => {
        onLostPointerCapture?.(event);
        end(event);
      }}
      className={merge(styles.dial, className)}
      // The thumb only hosts the input here: replace the inline position Base UI gives a thumb on a
      // straight track with the consumer's own style, so the dial lays itself out and the input covers it.
      render={(renderProps, state) => <div {...renderProps} style={typeof style === 'function' ? style(state) : style} />}
    >
      <span className={styles.scale} aria-hidden>
        {TICKS.map(({ angle, major }) => (
          <span key={angle} className={major ? styles.major : styles.minor} style={{ '--_tick': `${angle}deg` } as CSSProperties} />
        ))}
        <span className={styles.minimum}>−</span>
        <span className={styles.maximum}>+</span>
      </span>
      <span className={styles.collar} aria-hidden>
        <span className={styles.cap} style={{ '--_angle': `${knobAngle(value, min, max)}deg` } as CSSProperties}>
          <span className={styles.face}>
            <span className={styles.pointer} />
          </span>
        </span>
      </span>
    </BaseSlider.Thumb>
  );
}

/**
 * A rotary instrument control: a raised metal cap with a pointer, aluminium or dark, in a dark collar,
 * inside a 270° tick scale. Drag it up or right to turn it up (about 200 px sweeps the range), or use
 * the slider keys. Compose its parts: `Knob.Root` > (`Knob.Dial`, `Knob.Label`, `Knob.Value`).
 */
export const Knob = { Root, Dial, Label, Value };
