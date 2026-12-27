import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button';
import { Led } from './Led';

const text = { margin: 0, color: 'var(--fader-color-text)', fontFamily: 'var(--fader-font-family-sans)' } as const;
const row = { display: 'flex', gap: '1rem', alignItems: 'center' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;
/* Stand-ins for Card's module panels (not built yet): a material face with its rim. */
const panel = (material: string) =>
  ({
    padding: '1rem',
    borderRadius: 'var(--fader-radius-panel)',
    borderTop: `var(--fader-border-width-hairline) solid var(--fader-color-${material}-rim)`,
    background: `linear-gradient(180deg, var(--fader-color-${material}-face-top), var(--fader-color-${material}-face))`,
    color: `var(--fader-color-${material}-text)`,
    fontFamily: 'var(--fader-font-family-sans)',
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'center',
  }) as const;

const tones = ['on', 'success', 'warning', 'danger'] as const;

const meta = {
  title: 'Hardware/Led',
  component: Led,
  args: { lit: true },
  argTypes: {
    tone: { control: 'inline-radio', options: tones },
    shape: { control: 'inline-radio', options: ['round', 'pill'] },
    activity: { control: 'inline-radio', options: [undefined, 'blink', 'pulse'] },
  },
} satisfies Meta<typeof Led>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Each tone lit, above the same light unlit: off looks the same whatever the light means. */
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div style={row}>
        {tones.map((tone) => (
          <Led key={tone} tone={tone} lit />
        ))}
      </div>
      <div style={row}>
        {tones.map((tone) => (
          <Led key={tone} tone={tone} />
        ))}
      </div>
    </div>
  ),
};

export const Pill: Story = {
  render: () => (
    <div style={row}>
      <Led shape="pill" lit />
      <Led shape="pill" tone="danger" lit />
      <Led shape="pill" />
    </div>
  ),
};

/** Meaningful mode: the label says what the light means and its state. */
export const WithLabel: Story = {
  render: () => (
    <div style={row}>
      <Led tone="danger" lit label="Recording: on" />
      <p style={text}>Take 3</p>
    </div>
  ),
};

/** Inline, one space from the text on each side: the halo stays under the text's contrast floor. */
export const InText: Story = {
  render: () => (
    <p style={{ ...text, maxInlineSize: '24rem' }}>
      Input 1 <Led tone="danger" lit /> armed, input 2 <Led /> idle, bus <Led lit /> on.
    </p>
  ),
};

/** Sized from the text around it. */
export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <span style={{ fontSize: '0.8125rem' }}>
        <Led lit />
      </span>
      <span style={{ fontSize: '1rem' }}>
        <Led lit />
      </span>
      <span style={{ fontSize: '1.5rem' }}>
        <Led lit />
      </span>
    </div>
  ),
};

/** On every material and on glass: one of the socket's two edges always carries the contrast. */
export const OnSurfaces: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '0.75rem', inlineSize: '22rem' }}>
      {(['cream', 'orange', 'lilac', 'ink'] as const).map((material) => (
        <div key={material} style={panel(material)}>
          <Led lit />
          <Led />
          <Led tone="success" lit />
          <span>{material}</span>
        </div>
      ))}
      <div style={{ ...glass, ...row, gap: '0.75rem' }}>
        <Led lit />
        <Led />
        <Led tone="warning" lit />
        <span style={text}>glass</span>
      </div>
    </div>
  ),
};

/**
 * Activity: a blink and a pulse, each a burst of about four seconds that then holds steady lit; Replay
 * remounts them to play the burst again. The state is also in words. Visual tests run with reduced motion,
 * so their baselines show the steady lit lights; the motion is checked by hand.
 */
export const Activity: Story = {
  render: function Render() {
    const [take, setTake] = useState(0);
    return (
      <div style={{ ...row, gap: '1.5rem' }}>
        <span key={`blink-${take}`} style={{ ...row, gap: '0.5rem' }}>
          <Led tone="danger" lit activity="blink" />
          <span style={text}>Armed</span>
        </span>
        <span key={`pulse-${take}`} style={{ ...row, gap: '0.5rem' }}>
          <Led lit activity="pulse" label="Input 2: listening" />
          <span style={text}>Input 2</span>
        </span>
        <Button size="sm" onClick={() => setTake((n) => n + 1)}>
          Replay
        </Button>
      </div>
    );
  },
};

/** A continuous activity comes with a control that stops it (WCAG 2.2.2): here, a button next to the light. */
export const Continuous: Story = {
  render: function Render() {
    const [blinking, setBlinking] = useState(true);
    return (
      <div style={{ ...row, gap: '1.5rem' }}>
        <span style={{ ...row, gap: '0.5rem' }}>
          <Led tone="warning" lit activity={blinking ? 'blink' : undefined} continuous />
          <span style={text}>Searching</span>
        </span>
        <Button size="sm" onClick={() => setBlinking((on) => !on)}>
          {blinking ? 'Stop blinking' : 'Blink'}
        </Button>
      </div>
    );
  },
};
