import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button';
import { Card } from '../Card';
import { Label } from '../Label';
import { Led } from '../Led';
import { Switch } from '../Switch';
import { FlipClock } from './FlipClock';

const row = { display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' } as const;
const stack = { display: 'grid', gap: '1rem', justifyItems: 'start' } as const;

/** A fixed time, formatted by the story as a consumer would: the component never reads the clock. */
const time = (date: Date, seconds = false) =>
  [date.getHours(), date.getMinutes(), ...(seconds ? [date.getSeconds()] : [])].map((n) => String(n).padStart(2, '0')).join(':');
const MORNING = new Date(2026, 11, 18, 7, 59, 30);

const meta = {
  title: 'Hardware/FlipClock',
  component: FlipClock,
  args: { value: '07:59', label: 'Clock' },
} satisfies Meta<typeof FlipClock>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A time of day: two groups of flaps in a dark bezel, split by two orange lights. */
export const Default: Story = {
  render: () => <FlipClock value={time(MORNING)} label="Local time" />,
};

/** Hours, minutes and seconds. A clock that ticks every second must let users pause it or turn flipping off. */
export const WithSeconds: Story = {
  render: () => <FlipClock value={time(MORNING, true)} label="Local time" />,
};

/**
 * Counters keep a fixed number of flaps (`"0042"`, not `"42"`). A minus and a blank flap take a
 * tile each; a `.` separates groups like `:`. `valueText` says what the number means.
 */
export const Counters: Story = {
  render: () => (
    <div style={row}>
      <FlipClock value="0042" valueText="42 tasks done" label="Tasks done" />
      <FlipClock value=" -3" label="Temperature" valueText="minus 3 degrees" />
      <FlipClock value="12.5" label="Distance in kilometres" />
    </div>
  ),
};

/** Sized from its font size: the flaps, the bezel and the lights scale together. */
export const Sizes: Story = {
  render: () => (
    <div style={stack}>
      <FlipClock value="07:59" label="Small" style={{ fontSize: '1.5rem' }} />
      <FlipClock value="07:59" label="Default" />
      <FlipClock value="07:59" label="Large" style={{ fontSize: '4.5rem' }} />
    </div>
  ),
};

/**
 * Drive the value by hand. Only the flaps whose digit changes turn, the rightmost first; with
 * flipping off (or under reduced motion) the digits change at once. The score is announced
 * politely once it has been steady for a second.
 */
export const Changing: Story = {
  render: function Changing() {
    const [minutes, setMinutes] = useState(7 * 60 + 59);
    const [score, setScore] = useState(98);
    const [flip, setFlip] = useState(true);
    const clock = `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
    return (
      <div style={stack}>
        <div style={row}>
          <FlipClock value={clock} label="Clock" flip={flip} />
          <Button onClick={() => setMinutes((m) => m + 1)}>Next minute</Button>
        </div>
        <div style={row}>
          <FlipClock value={String(score % 1000).padStart(3, '0')} valueText={`Score ${score % 1000}`} announce="polite" label="Score" flip={flip} />
          <Button onClick={() => setScore((s) => s + 1)}>Add a point</Button>
          <Button onClick={() => setScore((s) => s + 25)}>Add 25</Button>
        </div>
        <Label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Switch checked={flip} onCheckedChange={setFlip} />
          Flipping
        </Label>
      </div>
    );
  },
};

/**
 * On a module, under its title (which names the display), with a status at the top right and a
 * caption below. The bezel makes it an object on glass and on every material.
 */
export const Surfaces: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(14rem, 1fr))', gap: '1rem', inlineSize: '46rem' }}>
      {([undefined, 'cream', 'ink', 'teal', 'coral', 'orange'] as const).map((tone) => {
        const name = tone ? tone[0]?.toUpperCase() + tone.slice(1) : 'Glass';
        const id = `flip-clock-surface-${tone ?? 'glass'}`;
        return (
          <Card.Root key={name} {...(tone ? { variant: 'module', tone } : {})}>
            <Card.Header>
              <Card.Title id={id}>{name}</Card.Title>
              <Card.Aside>
                <Led lit tone="success" />
              </Card.Aside>
            </Card.Header>
            <Card.Body>
              <FlipClock value="07:59" aria-labelledby={id} style={{ fontSize: '2rem' }} />
            </Card.Body>
            <Card.Footer>
              <Card.Description>Next alarm in 8 h</Card.Description>
            </Card.Footer>
          </Card.Root>
        );
      })}
    </div>
  ),
};

/** Right to left: the display takes its place from the container, but its digits still run left to right. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={row}>
        <span>الوقت</span>
        <FlipClock value="07:59" label="الوقت" />
      </div>
    </DirectionProvider>
  ),
};
