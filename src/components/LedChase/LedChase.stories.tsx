import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button';
import { Card, type CardTone } from '../Card';
import { LedChase } from './LedChase';

/*
 * Visual tests run with reduced motion, so a lit row is screenshotted steady: every light lit, the look a
 * burst settles into. The running light is checked by hand in Storybook (Replay plays a burst again).
 */

const text = { margin: 0, color: 'var(--fader-color-text)', fontFamily: 'var(--fader-font-family-sans)' } as const;
const row = { display: 'flex', gap: '1rem', alignItems: 'center' } as const;
const glass = {
  ...row,
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;
// One module per Card tone: a Record, so a new tone fails the typecheck until it is shown here.
const moduleTitles: Record<CardTone, string> = { cream: 'Cream', ink: 'Ink', teal: 'Teal', coral: 'Coral', orange: 'Orange', lilac: 'Lilac' };
const tones = ['on', 'success', 'warning', 'danger'] as const;

const meta = {
  title: 'Hardware/LedChase',
  component: LedChase,
  args: { lit: true },
  argTypes: {
    count: { control: { type: 'range', min: 3, max: 12, step: 1 } },
    tone: { control: 'inline-radio', options: tones },
    shape: { control: 'inline-radio', options: ['round', 'pill'] },
  },
} satisfies Meta<typeof LedChase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Unlit, every light in the row is dark. */
export const Unlit: Story = { args: { lit: false } };

/** One tone per row, for every light. */
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      {tones.map((tone) => (
        <LedChase key={tone} tone={tone} lit />
      ))}
    </div>
  ),
};

export const Pill: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <LedChase shape="pill" lit />
      <LedChase shape="pill" />
    </div>
  ),
};

/** From 3 to 12 lights; each light stays about one light's width from the next. */
export const Counts: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <LedChase count={3} lit />
      <LedChase count={12} lit />
    </div>
  ),
};

/**
 * Meaningful: the row is one image named by the state it stands for, next to the same words. Replay
 * remounts the row (a new key) to play its burst again.
 */
export const WithLabel: Story = {
  render: function Render() {
    const [take, setTake] = useState(0);
    return (
      <div style={row}>
        <LedChase key={take} lit label="Searching for devices" />
        <p style={text}>Searching for devices</p>
        <Button size="sm" onClick={() => setTake((n) => n + 1)}>
          Replay
        </Button>
      </div>
    );
  },
};

/** A continuous chase comes with a control that stops it (WCAG 2.2.2). */
export const Continuous: Story = {
  render: function Render() {
    const [scanning, setScanning] = useState(true);
    return (
      <div style={row}>
        <LedChase lit={scanning} continuous tone="success" />
        <p style={text}>{scanning ? 'Scanning' : 'Idle'}</p>
        <Button size="sm" onClick={() => setScanning((on) => !on)}>
          {scanning ? 'Stop' : 'Scan'}
        </Button>
      </div>
    );
  },
};

/** At the top right of a module, on its title's line, on every module tone and on glass. */
export const OnSurfaces: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        {(Object.keys(moduleTitles) as CardTone[]).map((tone) => (
          <Card.Root key={tone} variant="module" tone={tone} style={{ inlineSize: '15rem' }}>
            <Card.Header>
              <Card.Title>{moduleTitles[tone]}</Card.Title>
              <Card.Aside>
                <LedChase lit count={4} label="Scanning" />
              </Card.Aside>
            </Card.Header>
            <Card.Body>
              <LedChase lit={false} count={4} tone="warning" />
            </Card.Body>
          </Card.Root>
        ))}
      </div>
      <div style={glass}>
        <LedChase lit />
        <LedChase lit tone="danger" />
        <span style={text}>glass</span>
      </div>
    </div>
  ),
};
