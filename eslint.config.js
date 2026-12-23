// @ts-check
import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import storybook from 'eslint-plugin-storybook';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'site-dist', 'storybook-static', 'node_modules', 'tests/visual/node_modules', 'coverage'] },
  js.configs.recommended,
  ...tseslint.configs.strict,
  reactHooks.configs.flat['recommended-latest'],
  ...storybook.configs['flat/recommended'],
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      // Clean room and styling decisions (docs/standards/clean-room.md, docs/standards/styling.md).
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['@radix-ui/*', 'radix-ui'], message: 'fader-ui is built on Base UI (@base-ui/react) only.' },
            { group: ['styled-components', '@emotion/*', '@stitches/*', '@pandacss/*', '@stylexjs/*'], message: 'Styles are CSS Modules + tokens. See docs/standards/styling.md.' },
            { group: ['tailwindcss', 'tailwind-merge', 'clsx/*', 'class-variance-authority'], message: 'No Tailwind or cva. See docs/standards/styling.md.' },
          ],
        },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  {
    files: ['src/components/**/*.tsx'],
    ignores: ['src/**/*.stories.tsx', 'src/**/*.test.tsx'],
    rules: {
      // Inline styles may only carry dynamic custom properties (e.g. --fader-knob-angle), never raw values.
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXAttribute[name.name='style'] > JSXExpressionContainer > ObjectExpression > Property[computed=false] > Identifier.key",
          message: 'Inline style keys must be CSS custom properties (quoted "--fader-*" or "--_*"). Put visual values in the CSS module.',
        },
        {
          selector: "JSXAttribute[name.name='style'] > JSXExpressionContainer > ObjectExpression > Property > Literal.key:not([value=/^--(fader-|_)/])",
          message: 'Inline style keys must be CSS custom properties (quoted "--fader-*" or "--_*"). Put visual values in the CSS module.',
        },
        {
          selector: "JSXAttribute[name.name='style'] > JSXExpressionContainer > ObjectExpression > :matches(Property[computed=true], SpreadElement)",
          message: 'Inline style keys must be literal CSS custom properties ("--fader-*" or "--_*"), not computed or spread.',
        },
      ],
    },
  },
);
