import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Slider } from './Slider';

const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

type RootProps = ComponentProps<typeof Slider.Root>;

/** The usual composition: a label and its value above the groove, one thumb. */
function Example({ label, ...props }: RootProps & { label: string }) {
  return (
    <Slider.Root {...props}>
      <Slider.Label>{label}</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}

const meta = {
  title: 'Inputs/Slider',
  component: Slider.Root,
  decorators: [(Story) => <div style={{ inlineSize: '20rem' }}>{Story()}</div>],
} satisfies Meta<typeof Slider.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Example label="Volume" defaultValue={60} />,
};

/** `formatValue` gives the readout and the screen-reader value the same text. */
export const FormattedValue: Story = {
  render: () => <Example label="Send level" min={-60} max={6} defaultValue={-12} formatValue={(v) => `${v} dB`} />,
};

/** Two thumbs: the fill runs between them, and each thumb has its own name. */
export const Range: Story = {
  render: () => (
    <Slider.Root defaultValue={[20, 140]} max={200} formatValue={(v) => `${v} Hz`}>
      <Slider.Label>Band</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb index={0} getAriaLabel={() => 'Lowest frequency'} />
          <Slider.Thumb index={1} getAriaLabel={() => 'Highest frequency'} />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  ),
};

/** The fill in each accent material; teal is the default. */
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <Example label="Teal" defaultValue={60} />
      <Example label="Coral" tone="coral" defaultValue={60} />
      <Example label="Orange" tone="orange" defaultValue={60} />
      <Example label="Lilac" tone="lilac" defaultValue={60} />
    </div>
  ),
};

/** At the ends the thumb stays over the groove; the fill is empty or full. */
export const Ends: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <Example label="Minimum" defaultValue={0} />
      <Example label="Maximum" defaultValue={100} />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => <Example label="Volume" defaultValue={60} disabled />,
};

// Keyboard focus on the thumb: the two-tone ring round the cap.
export const Focused: Story = {
  render: () => <Example label="Volume" defaultValue={60} />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector('input')?.focus();
  },
};

export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Example label="Volume" defaultValue={60} />
    </div>
  ),
};
