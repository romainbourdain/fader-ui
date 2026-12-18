/**
 * Design tokens: the single source of truth for every raw value in fader-ui.
 *
 * `bun run tokens` writes src/styles/tokens.css from this file; CI fails when the CSS is stale.
 * Component CSS may only reference these through var(--fader-<name>) (enforced by stylelint).
 *
 * The palette is provisional: our own picks, to be refined from the Observer design spec
 * (docs/specs/visual-language.md). It is not measured from any other product.
 */

const palette = {
  cream50: '#fbf8f1',
  cream100: '#f3eee2',
  cream200: '#e6dfcf',
  cream300: '#d3c9b3',
  cream400: '#aba18b',
  ink400: '#5b5650',
  ink500: '#45413c',
  ink600: '#34302d',
  ink700: '#262321',
  ink800: '#1b1917',
  ink900: '#121110',
  orange300: '#f9a273',
  orange400: '#f2864a',
  orange500: '#e96b2a',
  orange700: '#a9461a',
  lilac200: '#e6d5f8',
  lilac300: '#d2b4f1',
  lilac400: '#bb93e8',
  lilac600: '#8a5fc4',
  amber200: '#fff3b0',
  amber300: '#ffe27a',
} as const;

/** Theme-independent tokens. */
export const base = {
  'space-1': '0.25rem',
  'space-2': '0.5rem',
  'space-3': '0.75rem',
  'space-4': '1rem',
  'space-5': '1.5rem',
  'space-6': '2rem',

  'radius-sm': '0.375rem',
  'radius-md': '0.75rem',
  'radius-lg': '1.125rem',
  'radius-xl': '1.75rem',
  'radius-pill': '999rem',

  'border-width-hairline': '0.0625rem',
  'border-width-focus': '0.125rem',

  'font-family-sans': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", "Roboto", sans-serif',
  'font-size-sm': '0.875rem',
  'font-size-md': '1rem',
  'font-size-lg': '1.375rem',
  'font-weight-medium': '500',
  'font-weight-semibold': '650',
  'letter-spacing-tight': '-0.02em',

  'duration-fast': '90ms',
  'duration-normal': '160ms',
  'easing-press': 'cubic-bezier(0.3, 0.7, 0.4, 1)',
  'easing-out': 'cubic-bezier(0, 0, 0.58, 1)',

  'opacity-disabled': '0.55',

  // Layers inside one control (its own stacking context): wall below face below content.
  'z-control-wall': '-2',
  'z-control-face': '-1',

  'key-depth': '0.5rem',
  'key-min-inline-size': '7.5rem',
  'key-block-size': '6rem',
  'led-inline-size': '1.375rem',
  'led-block-size': '0.4375rem',
} as const;

type ThemeTokens = Record<string, string>;

/** Light theme: cream hardware on a warm canvas. */
export const light = {
  'color-canvas': palette.cream200,
  'color-surface': palette.cream100,
  'color-text': palette.ink800,
  'color-text-muted': palette.ink500,
  'color-focus': palette.lilac600,

  'color-key-cream-top': palette.cream50,
  'color-key-cream-side': palette.cream400,
  'color-key-cream-text': palette.ink800,
  'color-key-orange-top': palette.orange400,
  'color-key-orange-side': palette.orange700,
  'color-key-orange-text': palette.ink900,
  'color-key-lilac-top': palette.lilac300,
  'color-key-lilac-side': palette.lilac600,
  'color-key-lilac-text': palette.ink900,
  'color-key-ink-top': palette.ink600,
  'color-key-ink-side': palette.ink900,
  'color-key-ink-text': palette.cream50,
  'color-key-highlight': 'rgb(255 255 255 / 55%)',

  'color-led-off': 'rgb(18 17 16 / 72%)',
  'color-led-on': palette.amber200,
  // Dark perimeter so the lit light keeps 3:1 against pale faces (WCAG 1.4.11).
  'color-led-rim': palette.ink800,

  'shadow-key-ambient': '0 0.75rem 1.25rem -0.5rem rgb(40 30 20 / 35%), 0 0.125rem 0.25rem rgb(40 30 20 / 18%)',
  'shadow-key-ambient-pressed': '0 0.25rem 0.5rem -0.25rem rgb(40 30 20 / 30%)',
  'shadow-key-face': 'inset 0 0.0625rem 0 rgb(255 255 255 / 60%), inset 0 -0.125rem 0.25rem rgb(0 0 0 / 8%)',
  'shadow-led-glow': '0 0 0.25rem rgb(255 226 122 / 90%), 0 0 0.75rem rgb(255 226 122 / 55%)',
  'shadow-led-inset': 'inset 0 0.0625rem 0.125rem rgb(0 0 0 / 50%)',
} as const satisfies ThemeTokens;

/** Dark theme: same names as light, so every component works in both. */
export const dark = {
  'color-canvas': palette.ink900,
  'color-surface': palette.ink800,
  'color-text': palette.cream100,
  'color-text-muted': palette.cream300,
  'color-focus': palette.lilac300,

  'color-key-cream-top': palette.cream100,
  'color-key-cream-side': palette.cream400,
  'color-key-cream-text': palette.ink800,
  'color-key-orange-top': palette.orange500,
  'color-key-orange-side': palette.orange700,
  'color-key-orange-text': palette.ink900,
  'color-key-lilac-top': palette.lilac400,
  'color-key-lilac-side': palette.lilac600,
  'color-key-lilac-text': palette.ink900,
  'color-key-ink-top': palette.ink500,
  'color-key-ink-side': palette.ink700,
  'color-key-ink-text': palette.cream50,
  'color-key-highlight': 'rgb(255 255 255 / 35%)',

  'color-led-off': 'rgb(0 0 0 / 78%)',
  'color-led-on': palette.amber300,
  'color-led-rim': palette.ink800,

  'shadow-key-ambient': '0 0.75rem 1.5rem -0.5rem rgb(0 0 0 / 70%), 0 0.125rem 0.25rem rgb(0 0 0 / 50%)',
  'shadow-key-ambient-pressed': '0 0.25rem 0.5rem -0.25rem rgb(0 0 0 / 60%)',
  'shadow-key-face': 'inset 0 0.0625rem 0 rgb(255 255 255 / 35%), inset 0 -0.125rem 0.25rem rgb(0 0 0 / 18%)',
  'shadow-led-glow': '0 0 0.25rem rgb(255 226 122 / 95%), 0 0 0.875rem rgb(255 226 122 / 60%)',
  'shadow-led-inset': 'inset 0 0.0625rem 0.125rem rgb(0 0 0 / 70%)',
} as const satisfies Record<keyof typeof light, string>;

export type BaseToken = keyof typeof base;
export type ThemeToken = keyof typeof light;
export type Token = BaseToken | ThemeToken;

/** `var(--fader-<name>)` for a known token, typed so a typo fails the typecheck. */
export function tokenVar(name: Token): string {
  return `var(--fader-${name})`;
}
