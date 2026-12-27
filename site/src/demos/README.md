# Demo pages

Whole pages built only from fader-ui components, to show the design system as a product would use it. Each one is a folder:

- `site/src/demos/<slug>/index.tsx`: the page as the default export, and `export const meta: DemoMeta` (title, description, optional order). The registry finds it; nothing else to edit.
- Styles in a CSS file in the same folder, every rule scoped under the page's root class, with `var(--fader-*)` tokens for colours, shadows, fonts, radii and durations.

The page is shown at `#/demo/<slug>`, full width, under a thin sticky demo bar (back to the docs, the other demos, the theme toggle). The bar's height is `var(--docs-demo-bar-size)`: a sticky header of the page sits at `inset-block-start: var(--docs-demo-bar-size)` with a `z-index` under 20. For the theme, use the bar's toggle, or `useTheme` from `site/src/lib/theme.ts` so both stay in step. It renders its own landmarks: `<main id="main" tabIndex={-1}>` (the skip link focuses it), one `h1`, and its own header and footer if it has them. Content is fictional and in our own words; images are our own (inline SVG) and recorded in `ATTRIBUTION.md`.
