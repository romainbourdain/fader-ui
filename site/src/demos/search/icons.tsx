// Line icons drawn for this demo (our own work, see ATTRIBUTION.md): 16-unit grid, round ends, in the text colour.
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="7" cy="7" r="4.25" />
      <path d="M10.25 10.25 13.5 13.5" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
    </Icon>
  );
}

/** Outlined at rest, filled when `filled`: the shape change carries the state, not only the colour. */
export function HeartIcon({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <Icon {...props}>
      <path
        d="M8 13.25S2.75 10.1 2.75 6.4A2.65 2.65 0 0 1 8 5.1a2.65 2.65 0 0 1 5.25 1.3C13.25 10.1 8 13.25 8 13.25Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </Icon>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.25 3.75v8.5l7-4.25-7-4.25Z" fill="currentColor" />
    </Icon>
  );
}

export function StopIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4.25" y="4.25" width="7.5" height="7.5" rx="1.25" fill="currentColor" />
    </Icon>
  );
}

export function GridIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.75" y="2.75" width="4.25" height="4.25" rx="1" />
      <rect x="9" y="2.75" width="4.25" height="4.25" rx="1" />
      <rect x="2.75" y="9" width="4.25" height="4.25" rx="1" />
      <rect x="9" y="9" width="4.25" height="4.25" rx="1" />
    </Icon>
  );
}

export function ListIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.75 4h10.5M2.75 8h10.5M2.75 12h10.5" />
    </Icon>
  );
}

export function SlidersIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.75 4.5h6.5M12.25 4.5h1M2.75 11.5h1M6.75 11.5h6.5" />
      <circle cx="10.75" cy="4.5" r="1.5" />
      <circle cx="5.25" cy="11.5" r="1.5" />
    </Icon>
  );
}

/** The Grainvault mark: a vault door whose dial is a sound wave. */
export function BrandMark(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" width="1em" height="1em" fill="none" aria-hidden="true" focusable="false" {...props}>
      <rect x="2" y="2" width="28" height="28" rx="8" fill="currentColor" />
      <circle cx="16" cy="16" r="9" stroke="var(--_mark-ink)" strokeWidth="2" />
      <path d="M10.5 16h1.75l1.5-3.5 2.25 7 2.25-7 1.5 3.5h1.75" stroke="var(--_mark-ink)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
