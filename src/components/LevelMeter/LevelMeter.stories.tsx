import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../Card';
import { Led } from '../Led';
import { LevelMeter } from './LevelMeter';

const row = { display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' } as const;
const stack = { display: 'grid', gap: '1rem', justifyItems: 'start' } as const;

/** A decibel range reads in decibels, never as a percentage of the range. */
const dB = (v: number) => `${Math.round(v)} dB`;

const meta = {
  title: 'Hardware/LevelMeter',
  component: LevelMeter,
  // Base UI requires a value; every story renders its own.
  args: { value: 60, 'aria-label': 'Level' },
} satisfies Meta<typeof LevelMeter>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A vertical bar of 12 segments, lit in pale yellow up to the value, with its label and readout. */
export const Default: Story = {
  render: () => <LevelMeter value={60} label="Input" showValue />,
};

/** Silent, low, half, high and full: silence still shows every dim segment, so it reads as "on, nothing". */
export const Levels: Story = {
  render: () => (
    <div style={row}>
      {[0, 25, 50, 75, 100].map((v) => (
        <LevelMeter key={v} value={v} label={`${v}`} />
      ))}
    </div>
  ),
};

/**
 * With `warning` and `danger` thresholds the segments light green, amber and red, and a wider gap
 * separates the zones, so the zone does not rest on colour. The value text adds "high" or "too high".
 */
export const Zones: Story = {
  render: () => (
    <div style={row}>
      {[45, 75, 97].map((v) => (
        <LevelMeter key={v} value={v} warning={66} danger={85} label={`${v}`} showValue />
      ))}
    </div>
  ),
};

/** A peak held by the consumer: one segment lit alone above a dark gap, in its own zone's colour. */
export const Peak: Story = {
  render: () => (
    <div style={row}>
      <LevelMeter value={40} peak={70} label="Plain" />
      <LevelMeter value={40} peak={92} warning={66} danger={85} label="Zones" />
      <LevelMeter value={70} peak={40} warning={66} danger={85} label="Below" />
    </div>
  ),
};

/** A decibel range with its own text: the readout and the value text say "-12 dB", not "80%". */
export const Decibels: Story = {
  render: () => <LevelMeter value={-12} min={-60} max={0} warning={-18} danger={-6} formatValue={dB} label="Output" showValue />,
};

/** The count sets the bar's length; segments keep their proportions. */
export const SegmentCounts: Story = {
  render: () => (
    <div style={row}>
      <LevelMeter value={60} segments={6} label="6" />
      <LevelMeter value={60} segments={12} label="12" />
      <LevelMeter value={60} segments={24} warning={66} danger={85} label="24" />
    </div>
  ),
};

/** Horizontal bars fill from the inline start, with the label and readout on a row above. */
export const Horizontal: Story = {
  render: () => (
    <div style={stack}>
      <LevelMeter orientation="horizontal" value={60} label="Signal" showValue />
      <LevelMeter orientation="horizontal" value={90} segments={20} warning={66} danger={85} label="Load" showValue />
    </div>
  ),
};

/** Compact fits beside a line of text; instrument stands beside a fader or knob. */
export const Sizes: Story = {
  render: () => (
    <div style={stack}>
      <p style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', margin: 0 }}>
        Microphone <LevelMeter size="compact" orientation="horizontal" value={55} aria-label="Microphone level" />
      </p>
      <div style={row}>
        <LevelMeter size="compact" value={55} warning={66} danger={85} label="Compact" />
        <LevelMeter value={55} warning={66} danger={85} label="Instrument" />
        <LevelMeter variant="grille" size="compact" value={55} label="Compact" />
        <LevelMeter variant="grille" value={55} label="Instrument" />
      </div>
    </div>
  ),
};

/**
 * The grille: holes light from the centre outwards as the level rises, the holes on the disc's edge
 * at half brightness. Dark at the minimum, every hole lit at the maximum.
 */
export const Grille: Story = {
  render: () => (
    <div style={row}>
      {[0, 30, 65, 100].map((v) => (
        <LevelMeter key={v} variant="grille" value={v} label={`${v}`} showValue />
      ))}
    </div>
  ),
};

/**
 * A decorative voice grille beside a visible status: the meter is hidden from assistive technology,
 * and the text and a separate Led say who is speaking.
 */
export const DecorativeGrille: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <LevelMeter variant="grille" size="compact" value={70} decorative />
      <Led lit tone="success" />
      <span>Speaking</span>
    </div>
  ),
};

/** The meter looks the same on a glass card and on module panels: its bezel or plaque makes it an object. */
export const Surfaces: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(13rem, 1fr))', gap: '1rem', inlineSize: '44rem' }}>
      <Card.Root>
        <Card.Body>
          <div style={row}>
            <LevelMeter value={75} warning={66} danger={85} peak={90} label="Glass" />
            <LevelMeter variant="grille" value={50} label="Voice" />
          </div>
        </Card.Body>
      </Card.Root>
      {(['cream', 'ink', 'teal', 'coral'] as const).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Body>
            <div style={row}>
              <LevelMeter value={75} warning={66} danger={85} peak={90} label={tone[0]?.toUpperCase() + tone.slice(1)} />
              <LevelMeter variant="grille" value={50} label="Voice" />
            </div>
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  ),
};

/** Right to left: a horizontal bar fills from the right, and its label moves to the right. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={stack}>
        <LevelMeter orientation="horizontal" value={80} warning={66} danger={85} label="Signal" showValue />
      </div>
    </DirectionProvider>
  ),
};
