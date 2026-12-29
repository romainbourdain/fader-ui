import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Card } from '../Card';
import { Progress } from './Progress';

type RootProps = ComponentProps<typeof Progress.Root>;

/** The usual composition: a label and its value above the groove. */
function Example({ label, ...props }: RootProps & { label: string }) {
  return (
    <Progress.Root {...props}>
      <Progress.Label>{label}</Progress.Label>
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}

const stack = { display: 'grid', gap: '1rem' } as const;

const meta = {
  title: 'Display/Progress',
  component: Progress.Root,
  // Base UI requires a value; every story renders its own.
  args: { value: 60 },
  decorators: [(Story) => <div style={{ inlineSize: '20rem' }}>{Story()}</div>],
} satisfies Meta<typeof Progress.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Example label="Exporting" value={60} />,
};

/** `formatValue` gives the readout and the screen-reader value the same text. */
export const FormattedValue: Story = {
  render: () => <Example label="Uploading files" value={3} max={8} formatValue={(v) => `${v} of 8`} />,
};

/** The fill in each accent material; orange is the default. */
export const Tones: Story = {
  render: () => (
    <div style={stack}>
      <Example label="Orange" value={60} />
      <Example label="Lilac" tone="lilac" value={60} />
      <Example label="Teal" tone="teal" value={60} />
      <Example label="Coral" tone="coral" value={60} />
    </div>
  ),
};

/** Empty at the start and full when complete; the groove still shows in both. */
export const Ends: Story = {
  render: () => (
    <div style={stack}>
      <Example label="Waiting" value={0} />
      <Example label="Done" value={100} />
    </div>
  ),
};

/**
 * A `null` value: a short segment travels along the groove. Under reduced motion (and in the
 * screenshots, which emulate it) the fill stands still as dashes; the label says what is going on.
 */
export const Indeterminate: Story = {
  render: () => (
    <div style={stack}>
      <Example label="Connecting" value={null} />
      <Example label="Scanning" tone="coral" value={null} />
    </div>
  ),
};

/**
 * The same bar on a glass card and on module cards; only the text follows the text roles each card
 * provides. The fill is the default orange, except on the teal and coral modules, which carry a fill of
 * their own accent (the dark groove keeps it visible).
 */
export const Surfaces: Story = {
  decorators: [(Story) => <div style={{ inlineSize: '40rem' }}>{Story()}</div>],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(12rem, 1fr))', gap: '1rem' }}>
      <Card.Root>
        <Card.Body>
          <div style={stack}>
            <Example label="Glass" value={60} />
            <Example label="Syncing" value={null} />
          </div>
        </Card.Body>
      </Card.Root>
      {(['cream', 'ink', 'teal', 'coral'] as const).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Body>
            <div style={stack}>
              <Example label={tone[0]?.toUpperCase() + tone.slice(1)} value={60} tone={tone === 'teal' || tone === 'coral' ? tone : 'orange'} />
              <Example label="Syncing" value={null} tone={tone === 'teal' || tone === 'coral' ? tone : 'orange'} />
            </div>
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  ),
};

/** Right to left: the fill starts at the right. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={stack}>
        <Example label="Exporting" value={60} />
        <Example label="Connecting" value={null} />
      </div>
    </DirectionProvider>
  ),
};
