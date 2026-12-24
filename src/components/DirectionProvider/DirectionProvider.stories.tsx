import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { Button } from '../Button';
import { Card } from '../Card';
import { Label } from '../Label';
import { Progress } from '../Progress';
import { Slider } from '../Slider';
import { Switch } from '../Switch';
import { Tabs } from '../Tabs';
import { DirectionProvider } from './DirectionProvider';

// The texts have no final full stop and no digits after words: in a right-to-left line, bidi rules
// would put a full stop at the left end of Latin text and reorder "Take 3".
const text = { margin: 0 } as const;
const column = { display: 'flex', flexDirection: 'column', gap: 'var(--fader-space-4)' } as const;
const row = { display: 'inline-flex', gap: '0.75rem', alignItems: 'center' } as const;

function Position() {
  return (
    <Slider.Root defaultValue={30}>
      <Slider.Label>Position</Slider.Label>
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

/** A panel of a few components, each laid out along the reading direction. `position` replaces the slider. */
function Panel({ position = <Position /> }: { position?: ReactNode }) {
  return (
    <Card.Root>
      <Card.Header>
        <Card.Title>Session</Card.Title>
        <Card.Description>Saved a few minutes ago</Card.Description>
      </Card.Header>
      <Card.Body>
        <div style={column}>
          <Tabs.Root defaultValue="mixer">
            <Tabs.List aria-label="Views">
              <Tabs.Tab value="mixer">Mixer</Tabs.Tab>
              <Tabs.Tab value="effects">Effects</Tabs.Tab>
              <Tabs.Tab value="routing">Routing</Tabs.Tab>
            </Tabs.List>
          </Tabs.Root>
          {position}
          <Label style={row}>
            <Switch defaultChecked />
            Auto-save
          </Label>
          <Progress.Root value={60}>
            <Progress.Label>Bouncing</Progress.Label>
            <Progress.Value />
            <Progress.Track>
              <Progress.Indicator />
            </Progress.Track>
          </Progress.Root>
          <p style={text}>Eight tracks on two buses</p>
        </div>
      </Card.Body>
      <Card.Footer>
        <Button size="sm" variant="ghost">
          Close
        </Button>
        <Button size="sm" variant="primary">
          Open
        </Button>
      </Card.Footer>
    </Card.Root>
  );
}

const meta = {
  title: 'Utilities/DirectionProvider',
  component: DirectionProvider,
  args: { direction: 'ltr' },
  argTypes: { direction: { control: 'inline-radio', options: ['ltr', 'rtl'] } },
  decorators: [(Story) => <div style={{ inlineSize: '24rem' }}>{Story()}</div>],
  render: (args) => (
    <DirectionProvider {...args}>
      <Panel />
    </DirectionProvider>
  ),
} satisfies Meta<typeof DirectionProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Left to right, the default: the components start on the left. */
export const LeftToRight: Story = {};

/**
 * Right to left: every component starts on the right. The first tab and the labels sit on the
 * right, the slider and the progress fill from the right, the switch turns on towards the left, the
 * footer's buttons end on the left, and the arrow keys follow (Arrow Left moves to the next tab).
 */
export const RightToLeft: Story = {
  args: { direction: 'rtl' },
};

/**
 * A left-to-right part in a right-to-left page: a playback position that runs left to right
 * whatever the language, inside a panel that reads right to left. The nested provider sets both
 * the `dir` and the arrow keys of its part.
 */
export const NestedLeftToRight: Story = {
  args: { direction: 'rtl' },
  render: (args) => (
    <DirectionProvider {...args}>
      <Panel
        position={
          <DirectionProvider direction="ltr">
            <Position />
          </DirectionProvider>
        }
      />
    </DirectionProvider>
  ),
};
