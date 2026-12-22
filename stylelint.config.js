// Token enforcement: component CSS may only use design tokens (var(--fader-*)) for colours,
// shadows, opacity, z-index, fonts, durations and easings, and never raw px. Raw values live in the generated
// token file only. See docs/standards/styling.md.
// Every CSS variable Base UI 1.10 sets on its parts (from its *CssVars.js files), except the slider ones.
// Update this list when a Base UI upgrade adds one.
const BASE_UI_VARS = [
  'transform-origin',
  'anchor-width', 'anchor-height', 'available-width', 'available-height',
  'popup-width', 'popup-height', 'positioner-width', 'positioner-height',
  'accordion-panel-width', 'accordion-panel-height', 'collapsible-panel-width', 'collapsible-panel-height',
  'active-tab-top', 'active-tab-right', 'active-tab-bottom', 'active-tab-left', 'active-tab-width', 'active-tab-height',
  'scroll-area-corner-width', 'scroll-area-corner-height', 'scroll-area-thumb-width', 'scroll-area-thumb-height',
  'scroll-area-overflow-x-start', 'scroll-area-overflow-x-end', 'scroll-area-overflow-y-start', 'scroll-area-overflow-y-end',
  'toast-index', 'toast-height', 'toast-frontmost-height', 'toast-offset-y', 'toast-swipe-movement-x', 'toast-swipe-movement-y',
  'drawer-height', 'drawer-frontmost-height', 'drawer-keyboard-inset', 'drawer-snap-point-offset',
  'drawer-swipe-movement-x', 'drawer-swipe-movement-y', 'drawer-swipe-progress', 'drawer-swipe-strength',
  'nested-dialogs', 'nested-drawers',
];

/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    'selector-class-pattern': ['^[a-z][a-zA-Z0-9]*$', { message: 'CSS Module classes are camelCase (e.g. .root, .ledLight).' }],
    // Custom properties are --fader-* (public tokens) or --_* (private to one component). Components may also
    // read the variables Base UI sets on its parts (BASE_UI_VARS), never set them (docs/standards/styling.md).
    'custom-property-pattern': [
      `^(fader-[a-z0-9-]+|_[a-z0-9-]+|${BASE_UI_VARS.join('|')})$`,
      { message: 'Custom properties are --fader-* (public tokens), --_* (private to one component), or a variable Base UI sets on its parts (read only).' },
    ],
    // Declarations only (never var()): a stylesheet may set --fader-* and --_*, never a Base UI variable.
    'property-disallowed-list': [['/^--(?!fader-|_)/'], { message: 'Variables Base UI sets on its parts are read with var(), never set.' }],
    'layer-name-pattern': '^fader\\.[a-z]+$',
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color'],
    'unit-disallowed-list': ['px', 'pt', 'cm', 'mm', 'in'],
    'declaration-no-important': true,
    'scale-unlimited/declaration-strict-value': [
      [
        '/color$/', 'fill', 'stroke', 'box-shadow', 'text-shadow', 'z-index', 'opacity',
        'font-family', 'font-size', 'font-weight',
        'transition-duration', 'transition-timing-function', 'animation-duration', 'animation-timing-function',
      ],
      {
        ignoreValues: ['transparent', 'currentcolor', 'inherit', 'initial', 'unset', 'none', '0'],
        // Also checks the durations and easings inside `transition` and `animation` shorthands.
        expandShorthand: true,
        disableFix: true,
      },
    ],
  },
  overrides: [
    {
      // Generated from src/tokens/tokens.ts: the only place raw values are allowed.
      files: ['src/styles/tokens.css'],
      rules: {
        'color-no-hex': null,
        'function-disallowed-list': null,
        'unit-disallowed-list': null,
        'scale-unlimited/declaration-strict-value': null,
      },
    },
  ],
};
