import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps, CSSProperties } from 'react';
import { Knob } from './Knob';

const row = { display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;
/*
 * Stand-ins for Card's module panels (not built yet): a material face with its rim, providing its
 * text roles to what it contains, as the card spec asks (`color` and the inherited muted role).
 */
const panel = (material: string) =>
  ({
    padding: '1rem',
    borderRadius: 'var(--fader-radius-panel)',
    borderTop: `var(--fader-border-width-hairline) solid var(--fader-color-${material}-rim)`,
    background: `linear-gradient(180deg, var(--fader-color-${material}-face-top), var(--fader-color-${material}-face))`,
    color: `var(--fader-color-${material}-text)`,
    '--fader-color-text-muted-current': `var(--fader-color-${material}-text-muted)`,
  }) as CSSProperties;

type RootProps = ComponentProps<typeof Knob.Root>;

/** The usual composition: the dial, with its label and readout below. */
function Example({ label, ...props }: RootProps & { label: string }) {
  return (
    <Knob.Root {...props}>
      <Knob.Dial />
      <Knob.Label>{label}</Knob.Label>
      <Knob.Value />
    </Knob.Root>
  );
}

const meta = {
  title: 'Hardware/Knob',
  component: Knob.Root,
} satisfies Meta<typeof Knob.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Example label="Volume" defaultValue={60} />,
};

/** `formatValue` gives the readout and the screen-reader value the same text. */
export const FormattedValue: Story = {
  render: () => <Example label="Gain" min={-60} max={6} defaultValue={-12} formatValue={(v) => `${v} dB`} />,
};

/** The small size has major ticks only. */
export const Small: Story = {
  render: () => (
    <div style={row}>
      <Example label="Tone" size="sm" defaultValue={30} />
      <Example label="Speed" size="sm" defaultValue={75} />
    </div>
  ),
};

/** At the ends the pointer stops on the first and last tick, either side of the bottom gap. */
export const Ends: Story = {
  render: () => (
    <div style={row}>
      <Example label="Minimum" defaultValue={0} />
      <Example label="Maximum" defaultValue={100} />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => <Example label="Volume" defaultValue={60} disabled />,
};

// Keyboard focus on the range input: the two-tone ring round the whole dial.
export const Focused: Story = {
  render: () => <Example label="Volume" defaultValue={60} />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector('input')?.focus();
  },
};

// A pointer pressed on the dial: the cap settles a third of its wall, and pointer focus shows no ring.
export const Dragging: Story = {
  render: () => <Example label="Volume" defaultValue={60} />,
  play: ({ canvasElement }) => {
    const dial = canvasElement.querySelector('input')?.parentElement;
    const { left = 0, top = 0 } = dial?.getBoundingClientRect() ?? {};
    dial?.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerId: 1, isPrimary: true, clientX: left + 40, clientY: top + 40 }),
    );
  },
};

/**
 * Without a visible label, `aria-label` names the dial. The scale takes the text roles of the
 * surface it is printed on; the collar, cap and pointer never change.
 */
export const OnSurfaces: Story = {
  render: () => (
    <div style={row}>
      <Example label="Canvas" defaultValue={20} size="sm" />
      <div style={glass}>
        <Example label="Glass" defaultValue={40} size="sm" />
      </div>
      {['cream', 'orange', 'lilac', 'ink'].map((material, i) => (
        <div key={material} style={panel(material)}>
          <Knob.Root defaultValue={20 + i * 20} size="sm">
            <Knob.Dial aria-label={`Level on ${material}`} />
          </Knob.Root>
        </div>
      ))}
    </div>
  ),
};

/** Right to left: the keys follow Base UI's direction, the drawing never mirrors (minimum at the lower left). */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Example label="Level" defaultValue={25} />
      </div>
    </DirectionProvider>
  ),
};
