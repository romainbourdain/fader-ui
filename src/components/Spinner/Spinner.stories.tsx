import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './Spinner';

const text = { margin: 0, color: 'var(--fader-color-text)', fontFamily: 'var(--fader-font-family-sans)' } as const;
const muted = { ...text, color: 'var(--fader-color-text-muted)', fontSize: 'var(--fader-font-size-caption)' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;
const row = { display: 'flex', gap: '1rem', alignItems: 'center' } as const;

const meta = {
  title: 'Display/Spinner',
  component: Spinner,
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The spinner is 1em square: it takes the font size of where it sits. */
export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <span style={{ fontSize: '1rem' }}>
        <Spinner />
      </span>
      <span style={{ fontSize: '1.5rem' }}>
        <Spinner />
      </span>
      <span style={{ fontSize: '2.5rem' }}>
        <Spinner />
      </span>
    </div>
  ),
};

export const OnGlass: Story = {
  render: () => (
    <div style={{ ...glass, ...row, inlineSize: '20rem', gap: '0.75rem' }}>
      <span style={{ fontSize: '1.5rem', display: 'flex' }}>
        <Spinner label="Bouncing mixdown" />
      </span>
      <div>
        <p style={text}>Bouncing mixdown</p>
        <p style={muted}>Track 4 of 12</p>
      </div>
    </div>
  ),
};
