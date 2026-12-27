// Line icons drawn for this demo (24-unit grid, round ends, the label colour). Decorative: the text next to each one says what it means.

import type { ReactNode } from 'react';

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export const ProfileIcon = () => (
  <Icon>
    <circle cx="12" cy="8.5" r="3.5" />
    <path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
  </Icon>
);

export const AudioIcon = () => (
  <Icon>
    <path d="M6 4v16M12 4v16M18 4v16" />
    <path d="M4 14h4M10 8h4M16 16h4" />
  </Icon>
);

export const BellIcon = () => (
  <Icon>
    <path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z" />
    <path d="M10 20.5h4" />
  </Icon>
);

export const PaletteIcon = () => (
  <Icon>
    <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.6-1-2.6 0-.9.7-1.5 1.7-1.5H17a3.5 3.5 0 0 0 3.5-3.5c0-4.2-3.8-7.7-8.5-7.7z" />
    <circle cx="8" cy="11" r="1" />
    <circle cx="11" cy="7.5" r="1" />
    <circle cx="15.5" cy="8.5" r="1" />
  </Icon>
);

export const KeysIcon = () => (
  <Icon>
    <rect x="3" y="6" width="18" height="12" rx="2.5" />
    <path d="M7 10h.01M10.5 10h.01M14 10h.01M17 10h.01M8 14h8" />
  </Icon>
);

export const DangerIcon = () => (
  <Icon>
    <path d="M12 4 21 19.5H3z" />
    <path d="M12 10v4M12 17h.01" />
  </Icon>
);

export const SunIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </Icon>
);

export const MoonIcon = () => (
  <Icon>
    <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z" />
  </Icon>
);

export const PlayIcon = () => (
  <Icon>
    <path d="M8 5.5v13l10-6.5z" />
  </Icon>
);

export const BarsIcon = () => (
  <Icon>
    <path d="M6 20v-6M10 20V9M14 20v-8M18 20V5" />
  </Icon>
);

export const GrilleIcon = () => (
  <Icon>
    <circle cx="7" cy="7" r="1.2" />
    <circle cx="12" cy="7" r="1.2" />
    <circle cx="17" cy="7" r="1.2" />
    <circle cx="7" cy="12" r="1.2" />
    <circle cx="12" cy="12" r="1.2" />
    <circle cx="17" cy="12" r="1.2" />
    <circle cx="7" cy="17" r="1.2" />
    <circle cx="12" cy="17" r="1.2" />
    <circle cx="17" cy="17" r="1.2" />
  </Icon>
);

export const SearchIcon = () => (
  <Icon>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="m15 15 5 5" />
  </Icon>
);

/** Tinmoth's mark: a moth whose wings are two fader slots. */
export const BrandMark = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 9v16" />
    <path d="M14 7.5 11.5 4M18 7.5 20.5 4" />
    <path d="M14 12C10 7 4 7 4 12.5S9 20 14 17" />
    <path d="M18 12c4-5 10-5 10 .5S23 20 18 17" />
    <path d="M9 11v4M23 11v4" />
  </svg>
);
