import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Card } from '../Card';
import { Led } from '../Led';
import { Alert } from './Alert';

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--fader-space-3)' } as const;
const list = { paddingInlineStart: '1.25rem' } as const;

const meta = {
  title: 'Feedback/Alert',
  component: Alert.Root,
  args: { tone: 'neutral' },
  argTypes: { tone: { control: 'inline-radio', options: ['neutral', 'success', 'warning', 'danger'] } },
  // One alert in a column of 26rem; stories that need more room set their own width.
  decorators: [(Story, { parameters }) => <div style={{ inlineSize: (parameters['width'] as string | undefined) ?? '26rem' }}>{Story()}</div>],
} satisfies Meta<typeof Alert.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A neutral note: the icon on raised glass, a title and a description. */
export const Default: Story = {
  render: (args) => (
    <Alert.Root {...args}>
      <Alert.Title>Projects now save every minute</Alert.Title>
      <Alert.Description>You can still save by hand at any time. Older versions are kept for a week.</Alert.Description>
    </Alert.Root>
  ),
};

/** Every tone: each icon has its own shape, and each title says its status in words. */
export const Tones: Story = {
  render: () => (
    <div style={column}>
      <Alert.Root>
        <Alert.Title>Note: the metronome follows the session tempo</Alert.Title>
        <Alert.Description>Change it in the transport bar.</Alert.Description>
      </Alert.Root>
      <Alert.Root tone="success">
        <Alert.Title>Bounce finished</Alert.Title>
        <Alert.Description>Mix 3 is saved to the session folder.</Alert.Description>
      </Alert.Root>
      <Alert.Root tone="warning">
        <Alert.Title>Input 2 is clipping</Alert.Title>
        <Alert.Description>Lower the gain on channel 2 before the next take.</Alert.Description>
      </Alert.Root>
      <Alert.Root tone="danger">
        <Alert.Title>Recording stopped: the disk is full</Alert.Title>
        <Alert.Description>The last 12 seconds were not saved.</Alert.Description>
      </Alert.Root>
    </div>
  ),
};

/**
 * Actions under the text. This one appears after a failed export, so it is a polite live region
 * (`role="status"`); an alert that is already there when the page loads has no role.
 */
export const WithActions: Story = {
  render: () => (
    <Alert.Root tone="danger" role="status">
      <Alert.Title>Export failed</Alert.Title>
      <Alert.Description>The session folder could not be written. Choose another folder or try again.</Alert.Description>
      <Alert.Actions>
        <Button size="sm" variant="primary">
          Try again
        </Button>
        <Button size="sm">Choose folder</Button>
      </Alert.Actions>
    </Alert.Root>
  ),
};

/** A title alone, centred on the icon's plate. */
export const TitleOnly: Story = {
  render: () => (
    <Alert.Root tone="success">
      <Alert.Title>All tracks are in sync</Alert.Title>
    </Alert.Root>
  ),
};

/** A longer description with a list; the text wraps under the title and the icon stays at the top. */
export const LongDescription: Story = {
  render: () => (
    <Alert.Root tone="warning">
      <Alert.Title>Three plug-ins could not be loaded</Alert.Title>
      <Alert.Description>
        <p>Their tracks play without them until you install them again:</p>
        <ul style={list}>
          <li>Tape saturation on Bass</li>
          <li>Plate reverb on Vocals</li>
          <li>Bus compressor on the master</li>
        </ul>
      </Alert.Description>
    </Alert.Root>
  ),
};

/**
 * Inside a glass card: the alert keeps its own surface tint, blur and panel radius, so its glass
 * stacks on the card's, a step more opaque. Card's glass-in-glass rule (raised tint, no second
 * blur, concentric corners) is not applied to it.
 */
export const OnGlass: Story = {
  parameters: { width: '28rem' },
  render: () => (
    <Card.Root>
      <Card.Header>
        <Card.Title>Export</Card.Title>
        <Card.Description>Mix 3, 44.1 kHz, 24-bit.</Card.Description>
      </Card.Header>
      <Card.Body>
        <Alert.Root tone="warning">
          <Alert.Title>Two tracks are muted</Alert.Title>
          <Alert.Description>They will be silent in the exported file.</Alert.Description>
        </Alert.Root>
      </Card.Body>
      <Card.Footer>
        <Button size="sm" variant="primary">
          Export
        </Button>
      </Card.Footer>
    </Card.Root>
  ),
};

/**
 * Next to a module: the alert explains in words what the module's lit light shows. It sits beside
 * the panel, on the page, never on it (glass is not placed inside a module).
 */
export const WithModule: Story = {
  parameters: { width: '28rem' },
  render: () => (
    <div style={column}>
      <Alert.Root tone="danger">
        <Alert.Title>Channel 2 is clipping</Alert.Title>
        <Alert.Description>Its clip light stays on until you lower the gain.</Alert.Description>
      </Alert.Root>
      <Card.Root variant="module">
        <Card.Header>
          <Card.Title>Channel 2</Card.Title>
          <Card.Aside>
            <Led lit tone="danger" label="Clip: on" />
          </Card.Aside>
        </Card.Header>
        <Card.Footer>
          <strong>CH-2</strong>
          <span>gain +18 dB</span>
        </Card.Footer>
      </Card.Root>
    </div>
  ),
};

/**
 * Right to left: the icon sits at the right and the text and actions start from there. The English
 * sentences are isolated with `<bdi>` so their punctuation stays at their end, as an app would show
 * text in a left-to-right language.
 */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Alert.Root tone="warning">
        <Alert.Title>
          <bdi>Input 2 is clipping</bdi>
        </Alert.Title>
        <Alert.Description>
          <bdi>Lower the gain on channel 2 before the next take.</bdi>
        </Alert.Description>
        <Alert.Actions>
          <Button size="sm">Lower gain</Button>
        </Alert.Actions>
      </Alert.Root>
    </div>
  ),
};
