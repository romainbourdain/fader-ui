import type { Meta, StoryObj } from '@storybook/react-vite';
import { Kbd } from './Kbd';

const text = { margin: 0, color: 'var(--fader-color-text)', fontFamily: 'var(--fader-font-family-sans)', lineHeight: 1.6 } as const;
const row = { display: 'inline-flex', gap: 'var(--fader-space-1)', alignItems: 'baseline' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

const meta = {
  title: 'Display/Kbd',
  component: Kbd,
  args: { children: 'K' },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Keys: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
      <Kbd>Esc</Kbd>
      <Kbd>Tab</Kbd>
      <Kbd>Space</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>A</Kbd>
      <Kbd>1</Kbd>
    </div>
  ),
};

export const Combination: Story = {
  render: () => (
    <span style={row}>
      <Kbd>Ctrl</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>R</Kbd>
    </span>
  ),
};

export const InText: Story = {
  render: () => (
    <p style={{ ...text, maxInlineSize: '28rem' }}>
      Press <Kbd>Space</Kbd> to start or stop playback, and <Kbd>R</Kbd> to arm the selected track for recording.
    </p>
  ),
};

export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <p style={text}>
        Undo with <span style={row}><Kbd>Ctrl</Kbd><Kbd>Z</Kbd></span>
      </p>
    </div>
  ),
};
