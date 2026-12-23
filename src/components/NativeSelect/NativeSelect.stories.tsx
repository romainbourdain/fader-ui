import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../Field';
import { NativeSelect } from './NativeSelect';

// The list that opens is the browser's own menu: it is drawn outside the page, so no story shows it open.

const rates = [
  { value: '44100', label: '44.1 kHz' },
  { value: '48000', label: '48 kHz' },
  { value: '88200', label: '88.2 kHz' },
  { value: '96000', label: '96 kHz' },
  { value: '192000', label: '192 kHz' },
];

const rateOptions = rates.map((rate) => (
  <option key={rate.value} value={rate.value}>
    {rate.label}
  </option>
));

const column = { display: 'flex', flexDirection: 'column', gap: '0.5rem', inlineSize: '16rem' } as const;
const glass = {
  ...column,
  gap: '1rem',
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

const meta = {
  title: 'Inputs/NativeSelect',
  component: NativeSelect,
  args: { 'aria-label': 'Sample rate', defaultValue: '48000', children: rateOptions },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  decorators: [(Story) => <div style={column}>{Story()}</div>],
} satisfies Meta<typeof NativeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** An option with an empty value stands for "nothing chosen yet": muted while it is chosen, and not offered again (`disabled`). */
export const Placeholder: Story = {
  args: {
    defaultValue: '',
    children: (
      <>
        <option value="" disabled>
          Choose a rate
        </option>
        {rateOptions}
      </>
    ),
  },
};

export const Sizes: Story = {
  render: () => (
    <>
      <NativeSelect size="sm" aria-label="Small" defaultValue="44100">
        {rateOptions}
      </NativeSelect>
      <NativeSelect size="md" aria-label="Medium" defaultValue="48000">
        {rateOptions}
      </NativeSelect>
      <NativeSelect size="lg" aria-label="Large" defaultValue="96000">
        {rateOptions}
      </NativeSelect>
    </>
  ),
};

/** Options in `<optgroup>`s; the browser draws the group labels in its list. */
export const Groups: Story = {
  args: {
    'aria-label': 'Output',
    defaultValue: 'bus-a',
    children: (
      <>
        <optgroup label="Hardware">
          <option value="main">Main out 1–2</option>
          <option value="phones">Headphones</option>
        </optgroup>
        <optgroup label="Buses">
          <option value="bus-a">Bus A</option>
          <option value="bus-b">Bus B</option>
        </optgroup>
        <option value="none">No output</option>
      </>
    ),
  },
};

/** A long label is cut with an ellipsis before the chevron. */
export const LongValue: Story = {
  args: {
    'aria-label': 'Input',
    defaultValue: 'loop',
    children: (
      <>
        <option value="mic">Microphone</option>
        <option value="loop">Loopback from the system mixer, channels 3 and 4</option>
      </>
    ),
  },
};

export const InField: Story = {
  render: () => (
    <Field.Root>
      <Field.Label>Sample rate</Field.Label>
      <NativeSelect defaultValue="48000">{rateOptions}</NativeSelect>
      <Field.Description>Used for every new recording.</Field.Description>
    </Field.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid>
      <Field.Label>Sample rate</Field.Label>
      <NativeSelect defaultValue="44100">{rateOptions}</NativeSelect>
      <Field.Error match>Pick 48 kHz or more for video projects.</Field.Error>
    </Field.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field.Root disabled>
      <Field.Label>Sample rate</Field.Label>
      <NativeSelect defaultValue="48000">{rateOptions}</NativeSelect>
      <Field.Description>Set by the audio interface.</Field.Description>
    </Field.Root>
  ),
};

export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Field.Root>
        <Field.Label>Sample rate</Field.Label>
        <NativeSelect defaultValue="48000">{rateOptions}</NativeSelect>
      </Field.Root>
      <Field.Root>
        <Field.Label>Bit depth</Field.Label>
        <NativeSelect defaultValue="">
          <option value="" disabled>
            Choose a depth
          </option>
          <option value="16">16 bit</option>
          <option value="24">24 bit</option>
          <option value="32">32 bit float</option>
        </NativeSelect>
      </Field.Root>
    </div>
  ),
};

export const Focused: Story = {
  play: ({ canvasElement }) => {
    canvasElement.querySelector('select')?.focus();
  },
};

/** In a right-to-left container, the text starts on the right and the chevron sits at the left end. */
export const RightToLeft: Story = {
  render: () => (
    <Field.Root dir="rtl">
      <Field.Label>Output</Field.Label>
      {/* Labels that start with a letter: a leading number would be moved to the right end by bidi rules. */}
      <NativeSelect defaultValue="phones">
        <option value="main">Main out 1–2</option>
        <option value="phones">Headphones</option>
        <option value="bus-a">Bus A</option>
      </NativeSelect>
    </Field.Root>
  ),
};
