import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Fader } from './Fader';

const row = { display: 'flex', gap: '1.5rem', alignItems: 'flex-end' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;
/*
 * Stand-ins for Card's module panels (not built yet): a material face with its rim, providing its
 * text role as `color` and its muted role as --fader-color-text-muted-current (card spec, *Text roles*).
 */
const panel = (material: string) =>
  ({
    padding: '1rem',
    borderRadius: 'var(--fader-radius-panel)',
    borderTop: `var(--fader-border-width-hairline) solid var(--fader-color-${material}-rim)`,
    background: `linear-gradient(180deg, var(--fader-color-${material}-face-top), var(--fader-color-${material}-face))`,
    color: `var(--fader-color-${material}-text)`,
    '--fader-color-text-muted-current': `var(--fader-color-${material}-text-muted)`,
  }) as const;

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

/** The same fader on glass and on module panels; only the scale's ink and the text follow the surface. */
export const Surfaces: Story = {
  render: () => (
    <div style={row}>
      <div style={glass}>
        <Example label="Glass" defaultValue={70} />
      </div>
      {['cream', 'ink', 'orange', 'lilac'].map((material) => (
        <div key={material} style={panel(material)}>
          <Example label={material[0]?.toUpperCase() + material.slice(1)} defaultValue={70} />
        </div>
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
