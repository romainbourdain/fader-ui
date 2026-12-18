# RFC-0001: Styling with CSS Modules, CSS custom property tokens and cascade layers

> Status: accepted · 2026-12-18

## Summary

Components are styled with plain CSS Modules. All raw values are design tokens defined in TypeScript (`src/tokens/tokens.ts`) and emitted as `--fader-*` custom properties. Everything ships in one stylesheet ordered by `@layer fader.*`.

## Motivation

fader-ui's look (layered shadows, bevels, gradients, glows, glass, physical press motion) needs the full power of CSS, while consumers' setups must stay unconstrained: React Server Components, SSR, any bundler, with or without Tailwind. Most of the code is written by agents, so the styling system must be predictable and mechanically checkable.

## Proposal

- CSS Modules per component; Base UI state through its `data-*` attributes and CSS variables (the approach of Base UI's own demos).
- Tokens in TypeScript (typed: light and dark must define the same names), generated to `src/styles/tokens.css`, checked in CI.
- `@layer fader.reset, fader.tokens, fader.base, fader.components, fader.states`; consumers' unlayered CSS wins.
- Vite library mode extracts one `fader-ui.css`; class names are `fader-<component>-<class>`.
- stylelint forbids raw colours, `px`, raw shadows, fonts, z-indexes, durations and `!important` outside the token file; ESLint forbids other styling systems and inline styles other than custom properties.

## Alternatives

Researched 2026-12-18 against how known libraries style themselves:

- **vanilla-extract** (runner-up): typed tokens compiled to static CSS, but needs a build plugin, is harder to lint with stylelint, and agents write TS objects instead of CSS.
- **Panda CSS**: can emit static CSS, but adds a codegen engine for little gain over tokens + CSS Modules.
- **Tailwind v4 shipped to consumers** (HeroUI v3 requires it): constrains every consumer; layered skeuomorphic shadows become unreadable arbitrary values.
- **StyleX**: consumers must also use StyleX for correct composition.
- **Runtime CSS-in-JS** (Emotion, styled-components): RSC-incompatible; styled-components is in maintenance mode.
- **Pigment CSS**: on hold.

Mantine (v7+) and Radix Themes ship plain CSS for the same reasons. shadcn/ui uses Tailwind, but it is a copy-paste registry, not a package.

## Consequences

- Dynamic values (knob angle, meter level) pass through inline custom properties only.
- Theme customisation (gap F2) builds on overriding `--fader-*` tokens.
