import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../Field';
import { Label } from '../Label';
import { Radio, RadioGroup } from './RadioGroup';

const row = { display: 'flex', gap: '2.5rem', alignItems: 'flex-start', flexWrap: 'wrap' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

const rates = [
  { value: '44100', label: '44.1 kHz' },
  { value: '48000', label: '48 kHz' },
  { value: '96000', label: '96 kHz' },
];

const meta = {
  title: 'Inputs/RadioGroup',
  component: RadioGroup,
  args: { 'aria-label': 'Sample rate', defaultValue: '48000' },
  render: (args) => (
    <RadioGroup {...args}>
      {rates.map((rate) => (
        <Label key={rate.value}>
          <Radio value={rate.value} />
          {rate.label}
        </Label>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Nothing chosen yet: every circle is an empty inset. */
export const Unselected: Story = { args: { defaultValue: undefined } };

export const Horizontal: Story = { args: { orientation: 'horizontal' } };

/** A disabled option in a live group, and a whole group disabled: the label fades with its circle. */
export const Disabled: Story = {
  render: () => (
    <div style={row}>
      <RadioGroup aria-label="Sample rate" defaultValue="44100">
        <Label>
          <Radio value="44100" />
          44.1 kHz
        </Label>
        <Label>
          <Radio value="48000" />
          48 kHz
        </Label>
        <Label>
          <Radio value="192000" disabled />
          192 kHz
        </Label>
      </RadioGroup>
      <RadioGroup aria-label="Bit depth" defaultValue="24" disabled>
        <Label>
          <Radio value="16" />
          16-bit
        </Label>
        <Label>
          <Radio value="24" />
          24-bit
        </Label>
      </RadioGroup>
    </div>
  ),
};

export const ReadOnly: Story = { args: { readOnly: true } };

/** In a field: the field's label names the group, each option has its own label in a `Field.Item`. */
export const InField: Story = {
  render: () => (
    <Field.Root>
      <Field.Label>Sample rate</Field.Label>
      <RadioGroup defaultValue="48000">
        {rates.map((rate) => (
          <Field.Item key={rate.value}>
            <Field.Label>
              <Radio value={rate.value} />
              {rate.label}
            </Field.Label>
          </Field.Item>
        ))}
      </RadioGroup>
      <Field.Description>Applies to new recordings.</Field.Description>
    </Field.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid>
      <Field.Label>Bounce format</Field.Label>
      <RadioGroup>
        <Field.Item>
          <Field.Label>
            <Radio value="wav" />
            WAV
          </Field.Label>
        </Field.Item>
        <Field.Item>
          <Field.Label>
            <Radio value="flac" />
            FLAC
          </Field.Label>
        </Field.Item>
      </RadioGroup>
      <Field.Error match>Pick a format before bouncing.</Field.Error>
    </Field.Root>
  ),
};

export const OnGlass: Story = {
  render: (args) => (
    <div style={glass}>
      <RadioGroup {...args}>
        {rates.map((rate) => (
          <Label key={rate.value}>
            <Radio value={rate.value} />
            {rate.label}
          </Label>
        ))}
      </RadioGroup>
    </div>
  ),
};

export const Focused: Story = {
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]')?.focus();
  },
};

const channels = [
  { value: 'mono', label: 'Mono' },
  { value: 'stereo', label: 'Stereo' },
  { value: 'surround', label: 'Surround' },
];

/**
 * In a right-to-left container, each circle leads its label on the right and the row starts on the right.
 * The labels are words without digits: a right-to-left line would put "kHz" before "44.1".
 * The layout follows `dir`, but Base UI's arrow keys do not: Left and Right still move as in a
 * left-to-right row here, until a `DirectionProvider` wraps the group (the `direction` gap).
 */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <RadioGroup aria-label="Channels" defaultValue="stereo">
        {channels.map((channel) => (
          <Label key={channel.value}>
            <Radio value={channel.value} />
            {channel.label}
          </Label>
        ))}
      </RadioGroup>
      <RadioGroup aria-label="Monitor channels" orientation="horizontal" defaultValue="stereo">
        {channels.map((channel) => (
          <Label key={channel.value}>
            <Radio value={channel.value} />
            {channel.label}
          </Label>
        ))}
      </RadioGroup>
    </div>
  ),
};
