import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, type CardTone } from '../Card';
import { Field } from '../Field';
import { RotarySelector, type RotarySelectorPosition } from './RotarySelector';
import styles from './RotarySelector.module.css';

const row = { display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' } as const;
const glass = {
  display: 'flex',
  gap: '2rem',
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;
// One module per Card tone: a Record, so a new tone fails the typecheck until it is shown here.
const moduleTitles: Record<CardTone, string> = {
  cream: 'Cream',
  ink: 'Ink',
  teal: 'Teal',
  coral: 'Coral',
  orange: 'Orange',
  lilac: 'Lilac',
};

const level: RotarySelectorPosition<string>[] = [
  { value: 'off', legend: 'Off' },
  { value: 'low', legend: 'Low' },
  { value: 'mid', legend: 'Mid' },
  { value: 'high', legend: 'High' },
];
const wave: RotarySelectorPosition<string>[] = [
  { value: 'sine', legend: 'Sine' },
  { value: 'square', legend: 'Square' },
  { value: 'saw', legend: 'Saw' },
];
const words = ['Off', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
const count = (n: number): RotarySelectorPosition<number>[] => words.slice(0, n).map((legend, value) => ({ value, legend }));

const meta = {
  title: 'Hardware/RotarySelector',
  component: RotarySelector,
  args: { positions: level, label: 'Level' },
} satisfies Meta<typeof RotarySelector<string>>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Without a value, the first enabled position is selected: a rotary switch is always somewhere. */
export const Default: Story = {};

/** The selected legend takes the text role and a heavier weight; the pointer points at its tick. */
export const Selected: Story = {
  render: () => (
    <div style={row}>
      <RotarySelector label="Level" positions={level} defaultValue="mid" />
      <RotarySelector label="Wave" positions={wave} defaultValue="saw" />
    </div>
  ),
};

/**
 * Two to eight positions, an eighth of a turn apart and centred on the top; seven fill the knob's
 * 270° arc, and eight sit a little closer.
 */
export const Positions: Story = {
  render: () => (
    <div style={row}>
      {[2, 3, 5, 7, 8].map((n) => (
        <RotarySelector key={n} label={`${n} positions`} positions={count(n)} defaultValue={n - 1} />
      ))}
    </div>
  ),
};

/** A disabled position fades, legend and tick, and the cap skips over it. */
export const DisabledPosition: Story = {
  render: () => (
    <RotarySelector
      label="Range"
      positions={[
        { value: 'x1', legend: '×1' },
        { value: 'x10', legend: '×10', disabled: true },
        { value: 'x100', legend: '×100' },
      ]}
      defaultValue="x100"
    />
  ),
};

/** The dial fades; the label keeps its contrast. */
export const Disabled: Story = { args: { defaultValue: 'low', disabled: true } };

// Read-only, with focus moved by the arrows to a position that is not selected: the ring goes round
// that position (its legend and tick), as the pointer still shows the selected one.
export const ReadOnly: Story = {
  args: { defaultValue: 'low', readOnly: true },
  play: ({ canvasElement }) => {
    canvasElement.querySelectorAll<HTMLElement>('[role="radio"]')[2]?.focus();
  },
};

// Keyboard focus on the selected position: the two-tone ring round the whole dial and its legends.
export const Focused: Story = {
  args: { defaultValue: 'mid' },
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]')?.focus();
  },
};

// A pointer pressed on the cap: it settles a third of its wall, and pointer focus shows no ring.
export const Turning: Story = {
  args: { defaultValue: 'mid' },
  play: ({ canvasElement }) => {
    const collar = canvasElement.querySelector(`.${styles.collar}`);
    const { left = 0, top = 0, width = 0 } = collar?.getBoundingClientRect() ?? {};
    collar?.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerId: 1, isPrimary: true, clientX: left + width / 2, clientY: top + width / 2 }),
    );
  },
};

/** In an invalid field: the collar gains the two-tone danger edge, and the field shows its message. */
export const Invalid: Story = {
  render: () => (
    <Field.Root invalid style={{ display: 'grid', gap: '0.5rem', justifyItems: 'center' }}>
      <Field.Label>Mode</Field.Label>
      <RotarySelector positions={wave} />
      <Field.Error match>Pick the wave for this voice.</Field.Error>
    </Field.Root>
  ),
};

/**
 * On every module material: the dark collar stands out on cream and the accents, the pale cap on
 * ink. Ticks, legends and the label take the panel's text roles.
 */
export const OnModules: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
      {(Object.keys(moduleTitles) as CardTone[]).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Header>
            <Card.Title>{moduleTitles[tone]}</Card.Title>
          </Card.Header>
          <Card.Body>
            <RotarySelector label="Level" positions={level} defaultValue="mid" />
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  ),
};

/** Directly on a glass surface: the ticks and legends use the chrome text roles. */
export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <RotarySelector label="Level" positions={level} defaultValue="high" />
      <RotarySelector aria-label="Wave" positions={wave} defaultValue="square" />
    </div>
  ),
};

/** Right to left: the keys follow Base UI's direction; the drawing never mirrors (clockwise is next). */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <RotarySelector label="Level" positions={level} defaultValue="low" />
      </div>
    </DirectionProvider>
  ),
};
