import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button';
import { Card } from '../Card';
import { Label } from '../Label';
import { Led } from '../Led';
import { Switch } from '../Switch';
import { TubeDigits } from './TubeDigits';

const row = { display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' } as const;
const stack = { display: 'grid', gap: '1rem', justifyItems: 'start' } as const;

const meta = {
  title: 'Hardware/TubeDigits',
  component: TubeDigits,
  args: { value: '0042', label: 'Count' },
} satisfies Meta<typeof TubeDigits>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A counter: one clear glass tube per digit, standing in a dark well inside an ink bezel. */
export const Default: Story = {
  render: () => <TubeDigits value="0042" valueText="42 visitors" label="Visitors" />,
};

/**
 * What a value can hold: a decimal dot lights at the lower right of the tube before it, `:` puts two
 * dots between groups, `-` is a minus, and a space is an unlit tube (still there, so the count reads).
 */
export const Characters: Story = {
  render: () => (
    <div style={stack}>
      <TubeDigits value="98.6" valueText="98.6 megahertz" label="Frequency" />
      <TubeDigits value="07:59" label="Time" />
      <TubeDigits value="-12" valueText="minus 12 degrees" label="Temperature" />
      <TubeDigits value=" 7" label="Track" />
    </div>
  ),
};

/** Every numeral the tubes draw. */
export const Numerals: Story = {
  render: () => <TubeDigits value="0123456789" label="Numerals" />,
};

/**
 * Sized from its font size: the tubes, the well and the bezel scale together. From a font size of
 * 45 CSS px, a fine mesh shows behind each numeral; smaller tubes show the dark well alone.
 */
export const Sizes: Story = {
  render: () => (
    <div style={stack}>
      <TubeDigits value="12.5" label="Body size" style={{ fontSize: '1rem' }} />
      <TubeDigits value="12.5" label="Default" />
      <TubeDigits value="12.5" label="Large, with the mesh" style={{ fontSize: '4.5rem' }} />
    </div>
  ),
};

/**
 * A long or essential reading also appears as real text, which users can resize and restyle: the
 * drawn numerals are an image of text (WCAG 1.4.5).
 */
export const WithRealText: Story = {
  render: () => (
    <div style={row}>
      <TubeDigits value="1284" label="Steps today" />
      <span>1,284 steps today</span>
    </div>
  ),
};

/**
 * Drive the value by hand. Only the tubes whose numeral changes cross-fade, the old one lingering a
 * little as a cooling filament does; with fading off (or under reduced motion) numerals change at once.
 * The score is announced politely once it has been steady for a second. The visual tests run under
 * reduced motion, so they show the value at rest; the fade is covered by the component's tests.
 */
export const Changing: Story = {
  render: function Changing() {
    const [score, setScore] = useState(98);
    const [tenths, setTenths] = useState(986);
    const [fade, setFade] = useState(true);
    return (
      <div style={stack}>
        <div style={row}>
          <TubeDigits value={String(score % 1000).padStart(3, '0')} valueText={`Score ${score % 1000}`} announce="polite" label="Score" fade={fade} />
          <Button onClick={() => setScore((s) => s + 1)}>Add a point</Button>
          <Button onClick={() => setScore((s) => s + 25)}>Add 25</Button>
        </div>
        <div style={row}>
          <TubeDigits value={(tenths / 10).toFixed(1).padStart(5, ' ')} valueText={`${(tenths / 10).toFixed(1)} megahertz`} label="Frequency" fade={fade} />
          <Button onClick={() => setTenths((t) => (t >= 1080 ? 875 : t + 1))}>Tune up</Button>
        </div>
        <Label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Switch checked={fade} onCheckedChange={setFade} />
          Fading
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
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(13rem, 1fr))', gap: '1rem', inlineSize: '44rem' }}>
      {([undefined, 'cream', 'ink', 'teal', 'coral', 'orange', 'lilac'] as const).map((tone) => {
        const name = tone ? tone[0]?.toUpperCase() + tone.slice(1) : 'Glass';
        const id = `tube-digits-surface-${tone ?? 'glass'}`;
        return (
          <Card.Root key={name} {...(tone ? { variant: 'module', tone } : {})}>
            <Card.Header>
              <Card.Title id={id}>{name}</Card.Title>
              <Card.Aside>
                <Led lit tone="success" />
              </Card.Aside>
            </Card.Header>
            <Card.Body>
              <TubeDigits value="98.6" aria-labelledby={id} style={{ fontSize: '2rem' }} />
            </Card.Body>
            <Card.Footer>
              <Card.Description>MHz</Card.Description>
            </Card.Footer>
          </Card.Root>
        );
      })}
    </div>
  ),
};

/** Right to left: the display takes its place from the container, but its numerals still run left to right. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={row}>
        <span>العداد</span>
        <TubeDigits value="12:30" label="العداد" />
      </div>
    </DirectionProvider>
  ),
};
