import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const text = { margin: 0, color: 'var(--fader-color-text)', fontFamily: 'var(--fader-font-family-sans)' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;
const row = { display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' } as const;

/* Our own glyphs, drawn for these stories. */
const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
const Dot = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="6" />
  </svg>
);

const meta = {
  title: 'Display/Badge',
  component: Badge,
  args: { children: 'Draft' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['neutral', 'teal', 'coral', 'orange', 'lilac', 'success', 'warning', 'danger'] },
    variant: { control: 'inline-radio', options: ['tag', 'counter'] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Neutral raised glass, the default: a badge takes a hue only when the hue says something. */
export const Default: Story = {};

/** Neutral, lilac for what is selected, and the three status plates. Each says its status in words. */
export const Tones: Story = {
  render: () => (
    <div style={row}>
      <Badge>Draft</Badge>
      <Badge tone="lilac">Selected</Badge>
      <Badge tone="success">Synced</Badge>
      <Badge tone="warning">Clipping</Badge>
      <Badge tone="danger">Offline</Badge>
    </div>
  ),
};

/**
 * The accent plates, for a hue the page gives a meaning to: here each instrument group keeps its colour
 * across the page, and these badges are its key. They say nothing about status, and never decorate.
 */
export const Accents: Story = {
  render: () => (
    <div style={row}>
      <Badge tone="teal">Drums</Badge>
      <Badge tone="coral">Bass</Badge>
      <Badge tone="orange">Synth</Badge>
      <Badge tone="lilac">Voice</Badge>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div style={row}>
      <Badge tone="success">
        <Check />
        Saved
      </Badge>
      <Badge tone="danger">
        <Dot />
        Recording
      </Badge>
    </div>
  ),
};

/**
 * Counters, indices and versions in the mono label style: uppercase, open tracking, figures of one width.
 * Beside a tag, which stays in the sans, a counter is as tall.
 */
export const Counter: Story = {
  render: () => (
    <div style={row}>
      <Badge variant="counter">12</Badge>
      <Badge variant="counter">3 / 8</Badge>
      <Badge variant="counter">v2.1</Badge>
      <Badge variant="counter">Step 2</Badge>
      <Badge variant="counter" tone="danger">
        4 errors
      </Badge>
      <Badge>Draft</Badge>
    </div>
  ),
};

export const OnGlass: Story = {
  render: () => (
    <div style={{ ...glass, display: 'flex', flexDirection: 'column', gap: '0.75rem', inlineSize: '22rem' }}>
      <div style={{ ...row, justifyContent: 'space-between' }}>
        <p style={text}>Bass take 3</p>
        <Badge tone="lilac">Selected</Badge>
      </div>
      <div style={row}>
        <Badge>Draft</Badge>
        <Badge tone="success">Synced</Badge>
        <Badge tone="warning">Clipping</Badge>
        <Badge tone="danger">Offline</Badge>
        <Badge variant="counter">3 / 8</Badge>
      </div>
    </div>
  ),
};
