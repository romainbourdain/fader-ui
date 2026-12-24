import type { Decorator, Preview } from '@storybook/react-vite';
import '../src/styles/index.css';
import { focusGuardAxeRule } from './axe-focus-guards.ts';
import './preview.css';

const withTheme: Decorator = (Story, context) => {
  const theme = context.globals['theme'] === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset['theme'] = theme;
  return <Story />;
};

const preview: Preview = {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: 'fader-ui theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
    // Accessibility violations fail stories (WCAG 2.2 AA, docs/standards/accessibility.md).
    a11y: {
      test: 'error',
      options: { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } },
      // `aria-hidden-focus` skips Base UI's focus guards: a false positive, excluded with the
      // operator's agreement on 2026-12-24. Remove when Base UI or axe fixes it (axe-focus-guards.ts).
      config: { rules: [focusGuardAxeRule] },
    },
  },
};

export default preview;
