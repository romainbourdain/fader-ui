import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../Card';
import { Knob } from '../Knob';
import { Gauge } from './Gauge';

const row = { display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' } as const;

const meta = {
  title: 'Hardware/Gauge',
  component: Gauge,
  // Base UI requires a value; every story renders its own.
  args: { value: 60, 'aria-label': 'Level' },
} satisfies Meta<typeof Gauge>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A medium dial: numbers at the majors, the unit under the hub, the label and readout under the bezel. */
export const Default: Story = {
  render: () => <Gauge value={64} unit="%" label="Load" showValue />,
};

/** At the minimum, inside the range and at the maximum. A value outside the range rests on the end tick. */
export const Values: Story = {
  render: () => (
    <div style={row}>
      <Gauge value={0} label="Minimum" showValue />
      <Gauge value={37} label="Inside the range" showValue />
      <Gauge value={100} label="Maximum" showValue />
      <Gauge value={140} label="Above the range" showValue />
    </div>
  ),
};

/**
 * Warning and danger bands outside the ticks: the danger band is twice as thick as the warning band,
 * so the zones read without colour. The value text adds "high" or "too high".
 */
export const Zones: Story = {
  render: () => (
    <div style={row}>
      {(
        [
          [60, 'Normal'],
          [95, 'High'],
          [131, 'Too high'],
        ] as const
      ).map(([v, name]) => (
        <Gauge key={v} value={v} min={0} max={150} warning={90} danger={120} unit="°C" label={name} showValue />
      ))}
    </div>
  ),
};

/** A danger zone alone draws one band; with no thresholds there are no bands. */
export const SingleZone: Story = {
  render: () => (
    <div style={row}>
      <Gauge value={70} danger={80} label="Danger only" />
      <Gauge value={70} warning={60} label="Warning only" />
    </div>
  ),
};

/** The peak light in the bottom gap: unlit, lit (with its halo on the dial), and beside a unit. No `peak`, no light. */
export const Peak: Story = {
  render: () => (
    <div style={row}>
      <Gauge value={40} peak={false} label="Unlit" />
      <Gauge value={96} danger={85} peak label="Lit" />
      <Gauge value={96} danger={85} peak unit="dB" label="With a unit" />
    </div>
  ),
};

/** A unit and a formatter: the numbers carry no unit; the readout and the value text add it ("2.5 bar"). */
export const Units: Story = {
  render: () => (
    <div style={row}>
      <Gauge value={2.5} min={0} max={6} divisions={6} unit="bar" formatValue={(v) => v.toFixed(1)} label="Pressure" showValue />
      <Gauge value={-4} min={-20} max={40} divisions={6} unit="°C" label="Outside" showValue />
      <Gauge value={4.2} min={0} max={8} divisions={8} unit="krpm" label="Engine" showValue />
    </div>
  ),
};

/**
 * Divisions from 2 to 12. Where neighbouring numbers would touch, the dial prints every second one
 * (always the minimum and the maximum); the ticks are never thinned.
 */
export const Divisions: Story = {
  render: () => (
    <div style={row}>
      <Gauge value={50} divisions={2} label="2 divisions" />
      <Gauge value={30} divisions={6} max={60} label="6 divisions" />
      <Gauge value={50} divisions={10} label="10: every second number" />
      <Gauge value={500} divisions={12} max={1200} label="12: every third number" />
    </div>
  ),
};

/** Small (about 5x body text, majors only, no numbers) fits beside a line of text; medium is the default. */
export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Gauge size="sm" value={72} warning={70} danger={90} label="Small" />
      <Gauge size="sm" value={72} peak unit="°C" label="Small, unit" />
      <Gauge value={72} warning={70} danger={90} label="Medium" />
    </div>
  ),
};

/** A decorative gauge beside the same value in text: hidden from assistive technology. */
export const Decorative: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <Gauge size="sm" value={48} decorative />
      <span>Fuel 48%</span>
    </div>
  ),
};

/**
 * The gauge looks the same everywhere: its ink bezel makes it an object, on glass and on every module
 * tone. The label and readout take the surface's text colours.
 */
export const Surfaces: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(14rem, 1fr))', gap: '1rem', inlineSize: '46rem' }}>
      <Card.Root>
        <Card.Body>
          <Gauge value={92} min={0} max={150} warning={90} danger={120} unit="°C" label="Glass" showValue />
        </Card.Body>
      </Card.Root>
      {(['cream', 'ink', 'teal', 'coral', 'orange', 'lilac'] as const).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Body>
            <Gauge value={92} min={0} max={150} warning={90} danger={120} peak={tone === 'ink'} unit="°C" label={tone[0]?.toUpperCase() + tone.slice(1)} showValue />
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  ),
};

/** In a row with knobs on a module, its usual place. */
export const WithKnobs: Story = {
  render: () => (
    <Card.Root variant="module" tone="teal" style={{ inlineSize: 'fit-content' }}>
      <Card.Body>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Gauge value={68} warning={75} danger={90} unit="%" label="Drive" showValue />
          <Knob.Root defaultValue={40}>
            <Knob.Dial />
            <Knob.Label>Gain</Knob.Label>
          </Knob.Root>
        </div>
      </Card.Body>
    </Card.Root>
  ),
};

/** Right to left: the dial does not mirror (clockwise is still more) and the light stays right of the unit. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={row}>
        <Gauge value={30} warning={60} danger={80} peak unit="%" label="Signal" showValue />
      </div>
    </DirectionProvider>
  ),
};
