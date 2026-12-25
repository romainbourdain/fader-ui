import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import styles from './RotarySelector.module.css';

/** One position of the selector: what it selects, the short word printed beside its tick, and whether it can be chosen. */
export interface RotarySelectorPosition<Value = unknown> {
  /** The value the group takes when this position is selected. */
  value: Value;
  /** One short word printed at the end of the position's tick ("Low", "Sine"). It is also the position's accessible name. */
  legend: string;
  /** Fades the position; it cannot be selected by click, key or drag, and the cap skips over it. */
  disabled?: boolean;
}

/**
 * The details given with every change. A click or a key comes from Base UI (`reason` `none`); a drag
 * gives the same shape, with the pointer event as `event`.
 */
export type RotarySelectorChangeEventDetails = BaseRadioGroup.ChangeEventDetails;

export interface RotarySelectorProps<Value = unknown>
  extends Omit<BaseRadioGroup.Props<Value>, 'className' | 'children' | 'render' | 'value' | 'defaultValue' | 'onValueChange'> {
  /**
   * The positions, two to eight, in clockwise order from the counter-clockwise end. They are spaced an
   * eighth of a turn apart, centred on the top of the dial, within the knob's 270° arc.
   */
  positions: readonly RotarySelectorPosition<Value>[];
  /** The visible name of the group, below the dial. Without it, give the group an `aria-label`. */
  label?: ReactNode;
  /** The selected value, for a controlled selector. */
  value?: Value;
  /** The value when first rendered, for an uncontrolled selector. Defaults to the first enabled position: a rotary switch always has a position. */
  defaultValue?: Value;
  /**
   * Called each time the selected position changes: on a click, an arrow key, and at each position a
   * drag reaches. Call `eventDetails.cancel()` to keep the current position.
   */
  onValueChange?: (value: Value, eventDetails: RotarySelectorChangeEventDetails) => void;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** The knob's arc: 270°, centred on the top. */
const ARC = 270;
/** A real rotary switch clicks an eighth of a turn between detents. */
const DETENT = 45;
/** CSS px of pointer travel (up plus right) from one position to the next, so eight positions take about the knob's full-range travel. */
const DRAG_STEP = 32;

/** The angle of each position, in degrees clockwise from the top. */
function positionAngles(count: number): number[] {
  const spacing = count > 1 ? Math.min(DETENT, ARC / (count - 1)) : 0;
  return Array.from({ length: count }, (_, i) => (i - (count - 1) / 2) * spacing);
}

// The library build keeps `process.env.NODE_ENV` (Vite library mode) for the consumer's bundler to
// replace, as Base UI's own build does.
declare const process: { env: { NODE_ENV?: string } };

const round = (n: number) => Math.round(n * 1000) / 1000;

/**
 * How far the positions reach from the centre, as fractions of their distance: sideways, above and
 * below. The dial is sized from them so that it holds its legends, and no wider than it needs to be.
 */
function reach(angles: number[]): CSSProperties {
  const rad = angles.map((a) => (a * Math.PI) / 180);
  return {
    '--_reach-x': round(Math.max(0, ...rad.map((a) => Math.abs(Math.sin(a))))),
    '--_reach-top': round(Math.max(0, ...rad.map((a) => Math.cos(a)))),
    '--_reach-bottom': round(Math.max(0, ...rad.map((a) => -Math.cos(a)))),
  } as CSSProperties;
}

/** Change details shaped like Base UI's own, so a drag reads like a click or a key. */
function dragDetails(event: PointerEvent): RotarySelectorChangeEventDetails {
  let canceled = false;
  let propagation = false;
  return {
    reason: 'none',
    event,
    trigger: undefined,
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

interface Drag {
  pointerId: number;
  x: number;
  y: number;
  /**
   * The dragged slot (an index among the enabled positions) before rounding, kept inside the ends so
   * there is no dead zone; before the first detent of a drag that started between two slots, within
   * half a slot of that start.
   */
  raw: number;
  /** The slot the cap rests on, or null while it is still on a position that cannot be selected. */
  slot: number | null;
  /** Where the drag started, between two slots when the cap started on a position that cannot be selected. */
  start: number;
}

/**
 * A rotary switch that clicks between a few named positions ("Off · Low · Mid · High"), with the
 * knob's aluminium cap and a tick per position. Built on Base UI's RadioGroup: each legend is a radio,
 * the arrow keys move the choice, and dragging the cap up or right turns it clockwise, a position
 * every 32 px. It always has a value.
 */
export function RotarySelector<Value>({
  positions,
  label,
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: RotarySelectorProps<Value>) {
  const [uncontrolled, setUncontrolled] = useState<Value | undefined>(() => defaultValue ?? positions.find((p) => !p.disabled)?.value);
  const [dragging, setDragging] = useState(false);
  const controlled = valueProp !== undefined;
  const value = controlled ? valueProp : uncontrolled;
  const id = useId();
  const radios = useRef<(HTMLElement | null)[]>([]);
  const drag = useRef<Drag | null>(null);

  // Above eight positions the legends crowd each other (rotary-selector spec, *Count*): use a Select.
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' && (positions.length < 2 || positions.length > 8)) {
      console.warn(`fader-ui RotarySelector: give two to eight positions (got ${positions.length}); for more, use Select.`);
    }
  }, [positions.length]);

  const angles = positionAngles(positions.length);
  const selected = positions.findIndex((p) => p.value === value);
  const enabled = positions.flatMap((p, i) => (p.disabled ? [] : [i]));

  // Base UI's group is controlled by this value, so clicks and keys (through Base UI) and drags
  // (through the cap) all land here, and a consumer's cancel() keeps the position in every case.
  const change = (next: Value, details: RotarySelectorChangeEventDetails) => {
    onValueChange?.(next, details);
    if (details.isCanceled) return false;
    if (!controlled) setUncontrolled(next);
    return true;
  };

  // The position a drag lands on takes focus, as the keys move it, without showing the focus ring.
  const focusPosition = (index: number) => radios.current[index]?.focus({ preventScroll: true, focusVisible: false } as FocusOptions);

  /** The group as Base UI marks it: disabled by itself or by its field, or read-only. */
  const inert = (element: Element) => {
    const group = element.closest('[role="radiogroup"]');
    return !group || group.hasAttribute('data-disabled') || group.hasAttribute('data-readonly');
  };

  const start = (event: ReactPointerEvent<HTMLElement>) => {
    // One pointer turns the cap at a time; a disabled or read-only selector does not turn.
    if (drag.current || event.button !== 0 || enabled.length === 0 || inert(event.currentTarget)) return;
    // No text selection: grab the cap without changing the position, and focus the selected radio.
    event.preventDefault();
    focusPosition(selected);
    const slot = enabled.indexOf(selected);
    // On a position that cannot be selected (or a value no position has), the cap starts between its
    // enabled neighbours, half a slot from each.
    const start = slot >= 0 ? slot : enabled.filter((i) => i < selected).length - 0.5;
    drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, raw: start, slot: slot >= 0 ? slot : null, start };
    setDragging(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const move = (event: ReactPointerEvent<HTMLElement>) => {
    const current = drag.current;
    if (!current || event.pointerId !== current.pointerId) return;
    // Right and up both turn it clockwise, and add up; screen y grows downwards.
    const travel = event.clientX - current.x - (event.clientY - current.y);
    current.x = event.clientX;
    current.y = event.clientY;
    // Disabled mid-drag, it stops turning; the travel is still tracked, so re-enabling it does not jump.
    if (inert(event.currentTarget)) return;
    current.raw += travel / DRAG_STEP;
    // From between two slots, the first detent is half a slot away, towards an enabled position.
    // Until then the travel stays inside that half slot (at the start, on a side with no enabled
    // position), so there is no dead zone on the way back.
    if (current.slot === null) {
      const first = current.raw >= current.start + 0.5 ? current.start + 0.5 : current.raw <= current.start - 0.5 ? current.start - 0.5 : undefined;
      const index = first === undefined ? undefined : enabled[first];
      const position = index === undefined ? undefined : positions[index];
      if (first === undefined || index === undefined || !position || !change(position.value, dragDetails(event.nativeEvent))) {
        const low = current.start - (current.start - 0.5 >= 0 ? 0.5 : 0);
        const high = current.start + (current.start + 0.5 <= enabled.length - 1 ? 0.5 : 0);
        current.raw = Math.min(high, Math.max(low, current.raw));
        return;
      }
      current.slot = first;
      focusPosition(index);
    }
    current.raw = Math.min(enabled.length - 1, Math.max(0, current.raw));
    const target = Math.round(current.raw);
    // Click through every position on the way, so each one reached fires once.
    for (let slot = current.slot; slot !== target; slot = current.slot) {
      const next = slot + Math.sign(target - slot);
      const index = enabled[next];
      const position = index === undefined ? undefined : positions[index];
      if (index === undefined || !position || !change(position.value, dragDetails(event.nativeEvent))) return;
      current.slot = next;
      focusPosition(index);
    }
  };

  const end = (event: ReactPointerEvent<HTMLElement>) => {
    if (!drag.current || event.pointerId !== drag.current.pointerId) return;
    drag.current = null;
    setDragging(false);
  };

  const labelId = `${id}-label`;

  return (
    <BaseRadioGroup
      {...props}
      value={value}
      onValueChange={change}
      // Our label names the group; without one, Base UI's default (a field's label) stays in place.
      {...(ariaLabelledBy !== undefined || label != null ? { 'aria-labelledby': ariaLabelledBy ?? labelId } : {})}
      data-dragging={dragging ? '' : undefined}
      className={className ? `${styles.root} ${className}` : styles.root}
    >
      <div className={styles.dial} style={reach(angles)}>
        <span
          className={styles.collar}
          aria-hidden
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          onLostPointerCapture={end}
        >
          <span className={styles.cap} style={{ '--_rotary-angle': `${angles[Math.max(0, selected)] ?? 0}deg` } as CSSProperties}>
            <span className={styles.face}>
              <span className={styles.pointer} />
            </span>
          </span>
        </span>
        {positions.map((position, i) => (
          <BaseRadio.Root
            key={i}
            value={position.value}
            disabled={position.disabled}
            // The legend names its radio, even inside a field whose label would otherwise name every radio.
            aria-labelledby={`${id}-${i}`}
            ref={(element: HTMLElement | null) => {
              radios.current[i] = element;
            }}
            className={styles.position}
            style={{ '--_tick': `${angles[i]}deg` } as CSSProperties}
          >
            <span className={styles.tick} aria-hidden />
            <span id={`${id}-${i}`} className={styles.legend}>
              {position.legend}
            </span>
          </BaseRadio.Root>
        ))}
      </div>
      {label != null ? (
        <span id={labelId} className={styles.label}>
          {label}
        </span>
      ) : null}
    </BaseRadioGroup>
  );
}
