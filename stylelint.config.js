// Token enforcement: component CSS may only use design tokens (var(--fader-*)) for colours,
// shadows, opacity, z-index, fonts, durations and easings, and never raw px. Raw values live in the generated
// token file only. See docs/standards/styling.md.
/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    'selector-class-pattern': ['^[a-z][a-zA-Z0-9]*$', { message: 'CSS Module classes are camelCase (e.g. .root, .ledLight).' }],
    // Base UI sets its own read-only variables on its parts (positioner sizes, panel heights, tab indicator, toasts…);
    // they are read with var(), never set (docs/standards/styling.md).
    'custom-property-pattern': [
      '^(fader-[a-z0-9-]+|_[a-z0-9-]+|transform-origin|(anchor|available|popup|positioner)-(width|height)|(accordion|collapsible)-panel-(width|height)|active-tab-(top|right|bottom|left|width|height)|scroll-area-[a-z-]+|toast-[a-z-]+|drawer-[a-z-]+|nested-(dialogs|drawers))$',
      { message: "Custom properties are --fader-* (public tokens), --_* (private to one component), or a variable Base UI sets on its parts (read only)." },
    ],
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
