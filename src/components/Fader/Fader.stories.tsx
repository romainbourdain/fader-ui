import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Card } from '../Card';
import { Fader } from './Fader';

const row = { display: 'flex', gap: '1.5rem', alignItems: 'flex-end' } as const;
type RootProps = ComponentProps<typeof Fader.Root>;

/** The usual composition: the scale and groove, then the label and readout below. */
function Example({ label, scale = true, ...props }: RootProps & { label: string; scale?: boolean }) {
  return (
    <Fader.Root {...props}>
      <Fader.Control>
        {scale && <Fader.Scale />}
        <Fader.Track>
          <Fader.Indicator />
          <Fader.Thumb />
        </Fader.Track>
      </Fader.Control>
      <Fader.Label>{label}</Fader.Label>
      <Fader.Value />
    </Fader.Root>
  );
}

const meta = {
  title: 'Hardware/Fader',
  component: Fader.Root,
} satisfies Meta<typeof Fader.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Example label="Ch 1" defaultValue={70} />,
};

/** `formatValue` gives the readout and the screen-reader value the same text. */
export const FormattedValue: Story = {
  render: () => <Example label="Master" min={-60} max={6} defaultValue={-12} formatValue={(v) => `${v} dB`} />,
};

/** Several faders side by side make values easy to compare at a glance. */
export const Bank: Story = {
  render: () => (
    <div style={row}>
      {[80, 55, 65, 30, 90].map((value, i) => (
        <Example key={value} label={`Ch ${i + 1}`} defaultValue={value} />
      ))}
    </div>
  ),
};

/** The fill in each accent material; teal is the default. The cap stays cream. */
export const Tones: Story = {
  render: () => (
    <div style={row}>
      <Example label="Teal" defaultValue={60} />
      <Example label="Coral" tone="coral" defaultValue={60} />
      <Example label="Orange" tone="orange" defaultValue={60} />
      <Example label="Lilac" tone="lilac" defaultValue={60} />
    </div>
  ),
};

/** At the ends the cap stops at the end of the scale; the fill is empty or full, and the groove still shows. */
export const Ends: Story = {
  render: () => (
    <div style={row}>
      <Example label="Minimum" defaultValue={0} />
      <Example label="Maximum" defaultValue={100} />
    </div>
  ),
};

/** Small and medium caps; the travel is the same unless the `--fader-fader-travel` token is overridden. */
export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Example label="Small" size="sm" defaultValue={60} />
      <Example label="Medium" defaultValue={60} />
    </div>
  ),
};

/** Without a scale, or with fewer ticks: three majors and one minor tick between them. */
export const Scales: Story = {
  render: () => (
    <div style={row}>
      <Example label="None" scale={false} defaultValue={40} />
      <Fader.Root defaultValue={40}>
        <Fader.Control>
          <Fader.Scale majorTicks={3} minorTicks={1} />
          <Fader.Track>
            <Fader.Indicator />
            <Fader.Thumb />
          </Fader.Track>
        </Fader.Control>
        <Fader.Label>Coarse</Fader.Label>
        <Fader.Value />
      </Fader.Root>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => <Example label="Ch 1" defaultValue={70} disabled />,
};

// Keyboard focus on the cap: the two-tone ring round the whole control, scale included.
export const Focused: Story = {
  render: () => <Example label="Ch 1" defaultValue={70} />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector('input')?.focus();
  },
};

/**
 * The same fader on a glass card and on module cards; only the scale's ink and the text follow the
 * text roles each card provides. The orange module carries an orange fill (spec: the dark groove keeps it visible).
 */
export const Surfaces: Story = {
  render: () => (
    <div style={row}>
      <Card.Root>
        <Card.Body>
          <Example label="Glass" defaultValue={70} />
        </Card.Body>
      </Card.Root>
      {(['cream', 'ink', 'orange', 'lilac'] as const).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Body>
            <Example label={tone[0]?.toUpperCase() + tone.slice(1)} defaultValue={70} tone={tone === 'orange' ? 'orange' : 'teal'} />
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  ),
};

/** Right to left: the scale moves to the inline-start side (the right); the maximum stays at the top. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={row}>
        <Example label="Ch 1" defaultValue={70} />
      </div>
    </DirectionProvider>
  ),
};
