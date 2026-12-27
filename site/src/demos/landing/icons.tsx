// Line icons drawn for this demo page (our own work, see ATTRIBUTION.md). They take the text colour and are
// decorative: the text beside each one says what it means.
import type { ReactNode } from 'react';

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg className="lp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** The Mossbeat mark: three rings around a dot, a speaker cone seen from the front. */
export function Mark() {
  return (
    <svg className="lp-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5" opacity="0.35" />
      <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="2.5" opacity="0.65" />
      <circle cx="16" cy="16" r="4" fill="currentColor" />
    </svg>
  );
}

export const icons = {
  steps: (
    <Icon>
      <rect x="3" y="6" width="4" height="12" rx="1.5" />
      <rect x="10" y="6" width="4" height="12" rx="1.5" />
      <rect x="17" y="6" width="4" height="12" rx="1.5" />
    </Icon>
  ),
  wave: (
    <Icon>
      <path d="M2 12h3l2.5-7 4 14 3.5-10 2 3h5" />
    </Icon>
  ),
  sliders: (
    <Icon>
      <path d="M6 3v18M12 3v18M18 3v18" />
      <rect x="3.5" y="13" width="5" height="3" rx="1" />
      <rect x="9.5" y="6" width="5" height="3" rx="1" />
      <rect x="15.5" y="15" width="5" height="3" rx="1" />
    </Icon>
  ),
  keys: (
    <Icon>
      <rect x="2.5" y="6" width="19" height="12" rx="2.5" />
      <path d="M6.5 10h1M11.5 10h1M16.5 10h1M8 14h8" />
    </Icon>
  ),
  plug: (
    <Icon>
      <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4" />
    </Icon>
  ),
  leaf: (
    <Icon>
      <path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" />
      <path d="M5 19l7-7" />
    </Icon>
  ),
  check: (
    <Icon>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Icon>
  ),
  dash: (
    <Icon>
      <path d="M7 12h10" />
    </Icon>
  ),
  play: (
    <Icon>
      <path d="M8 5.5v13l10.5-6.5z" />
    </Icon>
  ),
  download: (
    <Icon>
      <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
    </Icon>
  ),
};
