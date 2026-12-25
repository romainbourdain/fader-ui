import { Meter } from '@base-ui/react/meter';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import { base } from '../../tokens/tokens';
import { Led } from '../Led';
import styles from './Gauge.module.css';

export type GaugeSize = 'sm' | 'md';
/** The zone the value is in, with thresholds: below `warning`, from `warning`, or from `danger`. */
export type GaugeZone = 'safe' | 'warning' | 'danger';

/** Turns a number into text, without the unit (for example "92" or "1.5"). */
export type GaugeFormatValue = (value: number) => string;

/** The words added to the value text in the warning and danger zones, so the zone is not told by colour alone. */
export interface GaugeZoneLabels {
  warning?: string;
  danger?: string;
}

const DEFAULT_ZONE_LABELS = { warning: 'high', danger: 'too high' } as const;
const DEFAULT_PEAK_LABEL = 'peak';

const DEFAULT_DIVISIONS = 5;
const MIN_DIVISIONS = 2;
const MAX_DIVISIONS = 12;
/** Minor ticks between two majors, on the medium dial. */
const MINORS = 3;

/** The scale's arc (shared with Knob): 270°, centred on the top, the minimum at about 7:30. */
const ARC = 270;
const START = -ARC / 2;

/** Radii as fractions of the dial's radius (gauge spec, *Proportions*). */
const TICK_INNER = 0.78;
const TICK_OUTER = 0.9;
const MINOR_INNER = 0.84;
const BAND_INNER = 0.92;
const BAND_WARNING_OUTER = 0.95;
const BAND_DANGER_OUTER = 0.98;
const NUMBER_RADIUS = 0.65;

/**
 * The room a number needs, in caption ems, to decide which numbers fit (gauge spec, *Numbers*): the
 * medium dial's radius in caption ems (read from the tokens, so it follows them), a tabular digit's
 * width, and the half-character gap between two numbers. Estimates, so a server render prints the
 * same; a consumer who overrides the dial size in CSS keeps the default's spacing.
 */
const DIAL_RADIUS_EM = Number.parseFloat(base['gauge-dial-size-md']) / 2 / Number.parseFloat(base['font-size-caption']);
const CHAR_EM = 0.6;
const GAP_EM = CHAR_EM / 2;

/** Absorbs floating-point noise when a value sits exactly on a threshold or a major tick. */
const EPSILON = 1e-9;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// The library build keeps `process.env.NODE_ENV` (Vite library mode) for the consumer's bundler to
// replace, as Base UI's own build does.
declare const process: { env: { NODE_ENV?: string } };

/** The needle's angle for a value: from -135° at the minimum to 135° at the maximum, clockwise from the top. */
function needleAngle(value: number, min: number, max: number): number {
  if (!(max > min)) return START;
  return START + (ARC * (clamp(value, min, max) - min)) / (max - min);
}

/** A point on the dial at `angle` (degrees, clockwise from the top) and `radius` (fraction of the dial's radius). */
function polar(angle: number, radius: number): { x: number; y: number } {
  const rad = (angle * Math.PI) / 180;
  return { x: radius * Math.sin(rad), y: -radius * Math.cos(rad) };
}

/** The zone of a value: a value equal to a threshold is in that threshold's zone. */
function zoneOf(value: number, warning: number | undefined, danger: number | undefined): GaugeZone {
  if (danger != null && value >= danger - EPSILON) return 'danger';
  if (warning != null && value >= warning - EPSILON) return 'warning';
  return 'safe';
}

/**
 * Which majors carry a number (gauge spec, *No overlap*): every `step`-th from the minimum, where
 * `step` is the smallest count whose arc gives the widest number room; the maximum always, and the
 * number before it dropped when it would sit too close to the maximum's.
 */
function numberedMajors(labels: readonly string[]): boolean[] {
  const divisions = labels.length - 1;
  const arc = DIAL_RADIUS_EM * NUMBER_RADIUS * ((ARC / divisions) * Math.PI) / 180;
  const room = Math.max(...labels.map((label) => label.length)) * CHAR_EM + GAP_EM;
  let step = 1;
  while (step < divisions && arc * step < room) step++;
  const shown = labels.map((_, i) => i % step === 0);
  const before = Math.floor((divisions - 1) / step) * step;
  if (!shown[divisions]) {
    shown[divisions] = true;
    if ((divisions - before) * arc < room) shown[before] = false;
  }
  return shown;
}

/** An SVG arc along the dial at `radius`, from one value angle to another (clockwise). */
function arcPath(from: number, to: number, radius: number): string {
  const a = polar(from, radius);
  const b = polar(to, radius);
  const large = to - from > 180 ? 1 : 0;
  return `M ${a.x} ${a.y} A ${radius} ${radius} 0 ${large} 1 ${b.x} ${b.y}`;
}

const noop = () => () => {};
/** True on the server and while hydrating, so the default number format matches the server's. */
const useHydrating = () =>
  useSyncExternalStore(
    noop,
    () => false,
    () => true,
  );

/** The shortest time the peak light holds each change: at most three changes a second (WCAG 2.3.1). */
const PEAK_HOLD = 1000 / 3;

/**
 * Holds each change of the peak light for at least a third of a second, whatever the consumer
 * sends; changes that arrive meanwhile collapse into the latest. Only the light waits: the value
 * text and `data-peak` follow the prop at once.
 */
function useHeldPeak(peak: boolean): boolean {
  const [shown, setShown] = useState(peak);
  const shownRef = useRef(peak);
  const latest = useRef(peak);
  const lastChange = useRef(-Infinity);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    latest.current = peak;
    if (timer.current !== undefined) return;
    const show = () => {
      timer.current = undefined;
      if (latest.current === shownRef.current) return;
      const now = performance.now();
      const wait = lastChange.current + PEAK_HOLD - now;
      if (wait > 0) {
        timer.current = setTimeout(show, wait);
        return;
      }
      lastChange.current = now;
      shownRef.current = latest.current;
      setShown(latest.current);
    };
    show();
  }, [peak]);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      timer.current = undefined;
    },
    [],
  );

  return shown;
}

type BaseRootProps = ComponentProps<typeof Meter.Root>;

interface GaugeOwnProps
  extends Omit<
    BaseRootProps,
    'className' | 'children' | 'render' | 'format' | 'getAriaValueText' | 'aria-valuetext' | 'aria-label' | 'aria-labelledby' | 'aria-hidden'
  > {
  /** `sm`: a dial about 5x body text across, majors only and no numbers. `md` (default): about 10x, with numbers. */
  size?: GaugeSize;
  /**
   * Turns a number into text, without the unit: the numbers on the scale, the readout and the value
   * text all use it. It gets the value clamped to `min`–`max`. Without it, the plain number in the
   * page's locale (never a percentage of the range).
   */
  formatValue?: GaugeFormatValue | undefined;
  /**
   * A short unit ("°C", "bar", "%"), printed on the dial under the hub and appended after a space to
   * the readout and the value text ("92 °C"). A gauge whose number means nothing without a unit
   * MUST set it, or a `formatValue` that says it.
   */
  unit?: string | undefined;
  /** Shows the value and unit as text under the dial. */
  showValue?: boolean;
  /** Equal intervals between major ticks, 2 to 12 (default 5). Majors always mark both ends. */
  divisions?: number | undefined;
  /** Where the warning zone starts, in the value's units: a thin amber band from there. */
  warning?: number | undefined;
  /** Where the danger zone starts, in the value's units: a band twice as thick, in red, from there. */
  danger?: number | undefined;
  /** The words added to the value text in the warning and danger zones (default "high", "too high"). */
  zoneLabels?: GaugeZoneLabels | undefined;
  /**
   * The peak light, which the consumer decides and holds (crossing `danger`, clipping): `true` lit,
   * `false` unlit. Without it, no light is drawn. The light changes at most three times a second.
   */
  peak?: boolean | undefined;
  /** The word added to the value text while `peak` is true (default "peak"). */
  peakLabel?: string | undefined;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/** Content that names the gauge: never empty (`null`, `undefined` or a boolean renders nothing). */
type GaugeLabel = Exclude<ReactNode, null | undefined | boolean>;

/** A gauge is named by a visible label, `aria-label` or `aria-labelledby`, or marked decorative. */
type GaugeName =
  | {
      /** The visible name, in the caption size, under the dial. */
      label: GaugeLabel;
      'aria-label'?: string;
      'aria-labelledby'?: string;
      decorative?: false;
    }
  | { label?: GaugeLabel | undefined; 'aria-label': string; 'aria-labelledby'?: string; decorative?: false }
  | { label?: GaugeLabel | undefined; 'aria-label'?: string; 'aria-labelledby': string; decorative?: false }
  | {
      /** Hides the whole gauge from assistive technology. The same value MUST then be given as text nearby. */
      decorative: true;
      label?: never;
      'aria-label'?: never;
      'aria-labelledby'?: never;
    };

export type GaugeProps = GaugeOwnProps & GaugeName;

/**
 * An analogue dial: a needle over a printed scale, under clear cover glass, in an ink bezel. It shows
 * one measured value in a range (a temperature, a pressure, a load), with optional warning and danger
 * bands and a peak light. It is a reading, not a control. Built on Base UI's Meter; the consumer
 * supplies the value.
 */
export function Gauge(props: GaugeProps) {
  const {
    value,
    min = 0,
    max = 100,
    size = 'md',
    formatValue,
    unit,
    showValue = false,
    divisions = DEFAULT_DIVISIONS,
    warning: warningProp,
    danger: dangerProp,
    zoneLabels,
    peak,
    peakLabel = DEFAULT_PEAK_LABEL,
    locale,
    label,
    decorative = false,
    className,
    ...rest
  } = props;

  const clamped = clamp(Number.isNaN(value) ? min : value, min, max);
  const count = Math.round(clamp(Number.isFinite(divisions) ? divisions : DEFAULT_DIVISIONS, MIN_DIVISIONS, MAX_DIVISIONS));
  const span = max - min;

  // A warning at or above danger, as given, is ignored; the thresholds left are clamped to the range.
  const givenDanger = dangerProp == null || Number.isNaN(dangerProp) ? undefined : dangerProp;
  const givenWarning = warningProp == null || Number.isNaN(warningProp) ? undefined : warningProp;
  const warningIgnored = givenWarning != null && givenDanger != null && givenWarning >= givenDanger;
  const danger = givenDanger == null ? undefined : clamp(givenDanger, min, max);
  const warning = givenWarning == null || warningIgnored ? undefined : clamp(givenWarning, min, max);
  useEffect(() => {
    if (warningIgnored && process.env.NODE_ENV !== 'production') {
      console.warn(`fader-ui Gauge: warning (${warningProp}) is at or above danger (${dangerProp}), so it is ignored.`);
    }
  }, [warningIgnored, warningProp, dangerProp]);

  const zoned = warning != null || danger != null;
  const zone: GaugeZone | undefined = zoned ? zoneOf(clamped, warning, danger) : undefined;

  // The default format: the plain number in the page's locale, in en-US until hydration (as Base UI does).
  const hydrating = useHydrating();
  const numberFormat = useMemo(() => new Intl.NumberFormat(locale ?? (hydrating ? 'en-US' : undefined)), [locale, hydrating]);
  const format = formatValue ?? ((n: number) => numberFormat.format(n));

  const withUnit = (n: number) => (unit ? `${format(n)} ${unit}` : format(n));
  const zoneWords = { ...DEFAULT_ZONE_LABELS, ...zoneLabels };
  const valueText = () => {
    let text = withUnit(clamped);
    if (zone === 'warning') text += `, ${zoneWords.warning}`;
    if (zone === 'danger') text += `, ${zoneWords.danger}`;
    if (peak) text += `, ${peakLabel}`;
    return text;
  };

  const majors = Array.from({ length: count + 1 }, (_, i) => ({
    angle: START + (ARC * i) / count,
    // Rounded so a range such as 0–1 in tenths prints 0.3, not 0.30000000000000004.
    value: Number((min + (span * i) / count).toPrecision(12)),
  }));
  const minors =
    size === 'md' ? majors.slice(0, -1).flatMap(({ angle }) => Array.from({ length: MINORS }, (_, j) => angle + ((ARC / count) * (j + 1)) / (MINORS + 1))) : [];
  const labels = size === 'md' ? majors.map((major) => format(major.value)) : [];
  const numbered = size === 'md' ? numberedMajors(labels) : [];

  const angleOf = (v: number) => needleAngle(v, min, max);
  const bands: { zone: 'warning' | 'danger'; from: number; to: number }[] = [];
  if (warning != null && span > 0) bands.push({ zone: 'warning', from: angleOf(warning), to: angleOf(danger ?? max) });
  if (danger != null && span > 0) bands.push({ zone: 'danger', from: angleOf(danger), to: angleOf(max) });

  const lit = useHeldPeak(peak ?? false);

  return (
    <Meter.Root
      {...rest}
      value={value}
      min={min}
      max={max}
      locale={locale}
      getAriaValueText={valueText}
      aria-hidden={decorative || undefined}
      data-size={size}
      data-zone={zone}
      data-peak={peak ? '' : undefined}
      className={className ? `${styles.root} ${className}` : styles.root}
    >
      <span className={styles.bezel} aria-hidden>
        <span className={styles.dial}>
          <svg className={styles.scale} viewBox="-1 -1 2 2" focusable="false">
            {bands.map((band) =>
              band.to > band.from ? (
                <path
                  key={band.zone}
                  className={styles.band}
                  data-zone={band.zone}
                  d={arcPath(band.from, band.to, (BAND_INNER + (band.zone === 'danger' ? BAND_DANGER_OUTER : BAND_WARNING_OUTER)) / 2)}
                  strokeWidth={(band.zone === 'danger' ? BAND_DANGER_OUTER : BAND_WARNING_OUTER) - BAND_INNER}
                />
              ) : null,
            )}
            {minors.map((angle) => {
              const a = polar(angle, MINOR_INNER);
              const b = polar(angle, TICK_OUTER);
              return <line key={`minor-${angle}`} className={styles.minor} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
            })}
            {majors.map(({ angle }) => {
              const a = polar(angle, TICK_INNER);
              const b = polar(angle, TICK_OUTER);
              return <line key={`major-${angle}`} className={styles.major} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
            })}
          </svg>
          {labels.map((text, i) => {
            const major = majors[i];
            if (!numbered[i] || !major) return null;
            const { x, y } = polar(major.angle, NUMBER_RADIUS);
            return (
              <span key={i} className={styles.number} style={{ '--_x': x, '--_y': y } as CSSProperties}>
                {text}
              </span>
            );
          })}
          {(unit || peak != null) && (
            <span className={styles.foot}>
              {unit && <span className={styles.unit}>{unit}</span>}
              {peak != null && <Led tone="danger" lit={lit} />}
            </span>
          )}
          <span className={styles.needleLayer}>
            <span className={styles.needle} style={{ '--_angle': `${angleOf(clamped)}deg` } as CSSProperties} />
          </span>
          <span className={styles.hub} />
          <span className={styles.glass} />
        </span>
      </span>
      {label != null && <Meter.Label className={styles.label}>{label}</Meter.Label>}
      {showValue && <Meter.Value className={styles.value}>{() => withUnit(clamped)}</Meter.Value>}
    </Meter.Root>
  );
}
