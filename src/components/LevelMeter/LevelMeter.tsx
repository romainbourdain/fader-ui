import { Meter } from '@base-ui/react/meter';
import { useCallback, useMemo, useRef, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import styles from './LevelMeter.module.css';
import { useFlashGuard } from './useFlashGuard';

export type LevelMeterVariant = 'bar' | 'grille';
export type LevelMeterSize = 'compact' | 'instrument';
export type LevelMeterOrientation = 'vertical' | 'horizontal';
/** The zone of a bar with thresholds: below `warning`, from `warning`, or from `danger`. */
export type LevelMeterZone = 'safe' | 'warning' | 'danger';

/** Turns the value into the text read out and shown (for example "-6 dB"). */
export type LevelMeterFormatValue = (value: number) => string;

/** The words added to the value text in the warning and danger zones, so the zone is not told by colour alone. */
export interface LevelMeterZoneLabels {
  warning?: string;
  danger?: string;
}

const DEFAULT_ZONE_LABELS = { warning: 'high', danger: 'too high' } as const;

const DEFAULT_SEGMENTS = 12;
const MIN_SEGMENTS = 5;
const MAX_SEGMENTS = 40;

/** Grille holes across the plaque, per size: an odd count, so one hole sits at the centre. */
const GRILLE_HOLES: Record<LevelMeterSize, number> = { compact: 5, instrument: 9 };

/** Absorbs floating-point noise when a value or threshold sits exactly on a slice's edge. */
const EPSILON = 1e-9;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Segments lit by a value: a segment lights once the value reaches the middle of its slice. */
function litSegments(value: number, min: number, max: number, count: number): number {
  if (!(max > min)) return 0;
  return clamp(Math.floor(((clamp(value, min, max) - min) / (max - min)) * count + 0.5 + EPSILON), 0, count);
}

/**
 * Each segment takes the zone of the upper end of its slice: a threshold inside a slice gives the
 * whole segment the higher zone, and a threshold on a slice's edge starts the zone at the next one.
 */
function segmentZones(min: number, max: number, count: number, warning?: number, danger?: number): LevelMeterZone[] {
  const span = max - min;
  return Array.from({ length: count }, (_, i) => {
    const upper = min + ((i + 1) * span) / count;
    if (danger != null && upper - danger > EPSILON * Math.abs(span)) return 'danger';
    if (warning != null && upper - warning > EPSILON * Math.abs(span)) return 'warning';
    return 'safe';
  });
}

/** The picture of a bar, one character per segment: `0` unlit, else its light (`P`eak in upper case). */
const ZONE_CODE: Record<LevelMeterZone | 'plain', string> = { plain: 'y', safe: 's', warning: 'w', danger: 'd' };

interface Hole {
  row: number;
  col: number;
  /** Distance from the plaque's centre, in hole pitches. */
  distance: number;
}

/** The holes of a round grille: a square grid of `count` × `count`, clipped to a circle. */
function grilleHoles(count: number): { holes: Hole[]; reach: number } {
  const centre = (count - 1) / 2;
  const holes: Hole[] = [];
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      const distance = Math.hypot(row - centre, col - centre);
      if (distance <= centre + 0.5) holes.push({ row: row + 1, col: col + 1, distance });
    }
  }
  return { holes, reach: Math.max(...holes.map((hole) => hole.distance)) };
}

/**
 * The picture of a grille, one character per hole: `1` lit, `h` half lit on the disc's edge, `0`
 * dark. The disc's radius grows linearly from nothing at `min` to past the outermost hole at `max`;
 * a hole within one pitch inside its edge is half lit.
 */
function grillePicture(holes: Hole[], reach: number, fraction: number): string {
  const radius = fraction * (reach + 1);
  return holes.map(({ distance }) => (radius - distance >= 1 - EPSILON ? '1' : radius - distance > EPSILON ? 'h' : '0')).join('');
}

type BaseRootProps = ComponentProps<typeof Meter.Root>;

interface LevelMeterOwnProps
  extends Omit<
    BaseRootProps,
    'className' | 'children' | 'render' | 'getAriaValueText' | 'aria-valuetext' | 'aria-label' | 'aria-labelledby' | 'aria-hidden'
  > {
  /** `compact` fits beside a line of text; `instrument` (default) stands beside a fader or knob. */
  size?: LevelMeterSize;
  /**
   * Turns the value into text. The meter reads it out (`aria-valuetext`) and the readout shows it, so
   * both say the same. It gets the value clamped to `min`–`max`. Without it, the value is formatted
   * with `format` (Intl options), or as a percentage of the range: a meter in any other unit (dB)
   * MUST pass one of the two.
   */
  formatValue?: LevelMeterFormatValue | undefined;
  /** Shows the value as text under the meter (beside its label on a horizontal bar). */
  showValue?: boolean;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** Content that names the meter: never empty (`null`, `undefined` or a boolean renders nothing). */
type LevelMeterLabel = Exclude<ReactNode, null | undefined | boolean>;

/** A meter is named by a visible label, `aria-label` or `aria-labelledby`, or marked decorative. */
type LevelMeterName =
  | {
      /** The visible name, in the caption size, under the meter (above a horizontal bar). */
      label: LevelMeterLabel;
      'aria-label'?: string;
      'aria-labelledby'?: string;
      decorative?: false;
    }
  | { label?: LevelMeterLabel | undefined; 'aria-label': string; 'aria-labelledby'?: string; decorative?: false }
  | { label?: LevelMeterLabel | undefined; 'aria-label'?: string; 'aria-labelledby': string; decorative?: false }
  | {
      /**
       * Hides the whole meter from assistive technology (a voice grille next to a visible
       * "Speaking"). The information MUST then be given elsewhere.
       */
      decorative: true;
      label?: never;
      'aria-label'?: never;
      'aria-labelledby'?: never;
    };

interface LevelMeterBarProps {
  /** `bar` (default): a row of segments in a dark glass window. `grille`: a perforated speaker grille. */
  variant?: 'bar';
  /** `vertical` (default) fills from the bottom; `horizontal` fills from the inline start. */
  orientation?: LevelMeterOrientation;
  /** Segments in the bar, 5 to 40 (default 12). The count sets the bar's length. */
  segments?: number | undefined;
  /** Where the warning zone starts, in the value's units. Segments from there light amber. */
  warning?: number | undefined;
  /** Where the danger zone starts, in the value's units. Segments from there light red. */
  danger?: number | undefined;
  /**
   * A peak the consumer holds and releases: its segment stays lit above the bar, in its zone's
   * colour. A peak at or below the value is ignored.
   */
  peak?: number | undefined;
  /** The words added to the value text in the warning and danger zones (default "high", "too high"). */
  zoneLabels?: LevelMeterZoneLabels | undefined;
}

interface LevelMeterGrilleProps {
  variant: 'grille';
  orientation?: never;
  segments?: never;
  warning?: never;
  danger?: never;
  peak?: never;
  zoneLabels?: never;
}

export type LevelMeterProps = LevelMeterOwnProps & LevelMeterName & (LevelMeterBarProps | LevelMeterGrilleProps);

/**
 * A measured level that changes over time (audio, voice activity, signal), shown as lights: a
 * segmented bar in a dark glass window, or a speaker grille whose holes light from the centre. It
 * is a reading, not a control. Built on Base UI's Meter; the consumer supplies the value.
 */
export function LevelMeter(props: LevelMeterProps) {
  const {
    value,
    min = 0,
    max = 100,
    variant = 'bar',
    size = 'instrument',
    orientation = 'vertical',
    segments = DEFAULT_SEGMENTS,
    warning,
    danger,
    peak,
    zoneLabels,
    formatValue,
    showValue = false,
    label,
    decorative = false,
    className,
    ...rest
  } = props;

  const bar = variant === 'bar';
  const clamped = clamp(Number.isNaN(value) ? min : value, min, max);
  const count = Math.round(clamp(Number.isFinite(segments) ? segments : DEFAULT_SEGMENTS, MIN_SEGMENTS, MAX_SEGMENTS));
  const zoned = bar && (warning != null || danger != null);

  const zones = useMemo(() => segmentZones(min, max, count, warning, danger), [min, max, count, warning, danger]);
  const lit = litSegments(clamped, min, max, count);
  // The zone of the bar's highest lit segment (the peak marker excluded): data-zone and the value text.
  const zone: LevelMeterZone | undefined = zoned ? (lit > 0 ? zones[lit - 1] : 'safe') : undefined;

  const holes = useMemo(() => grilleHoles(GRILLE_HOLES[size]), [size]);

  let target: string;
  if (bar) {
    const peakLit = peak == null || Number.isNaN(peak) ? 0 : litSegments(peak, min, max, count);
    const peakIndex = peakLit > lit ? peakLit - 1 : -1;
    target = zones
      .map((segmentZone, i) => {
        const code = ZONE_CODE[zoned ? segmentZone : 'plain'];
        return i === peakIndex ? code.toUpperCase() : i < lit ? code : '0';
      })
      .join('');
  } else {
    target = grillePicture(holes.holes, holes.reach, max > min ? (clamped - min) / (max - min) : 0);
  }

  // The lit cells (segments or holes), which the flash guard measures at their rendered size.
  const cells = useRef<HTMLElement>(null);
  const setCells = useCallback((node: HTMLElement | null) => {
    cells.current = node;
  }, []);
  const shown = useFlashGuard(target, cells);

  const text = (formatted: string) => (formatValue ? formatValue(clamped) : formatted);
  const words = { ...DEFAULT_ZONE_LABELS, ...zoneLabels };
  const valueText = (formatted: string) => {
    const said = text(formatted);
    return zone === 'warning' ? `${said}, ${words.warning}` : zone === 'danger' ? `${said}, ${words.danger}` : said;
  };

  return (
    <Meter.Root
      {...rest}
      value={value}
      min={min}
      max={max}
      getAriaValueText={valueText}
      aria-hidden={decorative || undefined}
      data-variant={variant}
      data-size={size}
      data-orientation={bar ? orientation : undefined}
      data-zone={zone}
      className={className ? `${styles.root} ${className}` : styles.root}
    >
      {label != null && <Meter.Label className={styles.label}>{label}</Meter.Label>}
      {showValue && <Meter.Value className={styles.value}>{(formatted) => text(formatted)}</Meter.Value>}
      {bar ? (
        <Meter.Track className={styles.bezel} aria-hidden>
          <span ref={setCells} className={styles.window}>
            {zones.map((segmentZone, i) => {
              const code = shown.length === count ? (shown[i] ?? '0') : '0';
              return (
                <span
                  key={i}
                  className={styles.segment}
                  data-zone={zoned ? segmentZone : undefined}
                  data-boundary={zoned && i > 0 && zones[i - 1] !== segmentZone ? '' : undefined}
                  data-lit={code !== '0' ? '' : undefined}
                  data-peak={code !== '0' && code === code.toUpperCase() ? '' : undefined}
                />
              );
            })}
          </span>
        </Meter.Track>
      ) : (
        <Meter.Track ref={setCells} className={styles.plaque} aria-hidden style={{ '--_holes': GRILLE_HOLES[size] } as CSSProperties}>
          {holes.holes.map(({ row, col }, i) => {
            const code = shown.length === holes.holes.length ? (shown[i] ?? '0') : '0';
            return (
              <span
                key={`${row}-${col}`}
                className={styles.hole}
                data-lit={code === '1' ? 'full' : code === 'h' ? 'half' : undefined}
                style={{ '--_row': row, '--_col': col } as CSSProperties}
              />
            );
          })}
        </Meter.Track>
      )}
    </Meter.Root>
  );
}
