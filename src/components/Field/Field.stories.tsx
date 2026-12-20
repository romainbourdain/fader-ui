import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../Input';
import { Field } from './Field';

const glass = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

const meta = {
  title: 'Inputs/Field',
  component: Field.Root,
  decorators: [(Story) => <div style={{ inlineSize: '20rem' }}>{Story()}</div>],
} satisfies Meta<typeof Field.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Track name</Field.Label>
      <Input defaultValue="Bass take 3" />
      <Field.Description>Shown on the channel strip.</Field.Description>
    </Field.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid>
      <Field.Label>Tempo</Field.Label>
      <Input defaultValue="999" inputMode="numeric" />
      <Field.Description>Beats per minute.</Field.Description>
      <Field.Error match>Enter a tempo from 20 to 300.</Field.Error>
    </Field.Root>
  ),
};

/** The error has no children: it shows what `validate` returned, here two messages, after the field loses focus. */
export const ValidationMessages: Story = {
  render: () => (
    <Field.Root
      validationMode="onBlur"
      validate={(value) =>
        String(value).length > 8 ? ['Use 8 characters or fewer.', 'Letters and digits only, no spaces.'] : null
      }
    >
      <Field.Label>Bus name</Field.Label>
      <Input defaultValue="Drum bus 2" />
      <Field.Error />
    </Field.Root>
  ),
  play: ({ canvasElement }) => {
    const input = canvasElement.querySelector('input');
    input?.focus();
    input?.blur();
  },
};

export const Disabled: Story = {
  render: () => (
    <Field.Root disabled>
      <Field.Label>Track name</Field.Label>
      <Input defaultValue="Bass take 3" />
      <Field.Description>Shown on the channel strip.</Field.Description>
    </Field.Root>
  ),
};

export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Field.Root>
        <Field.Label>Project</Field.Label>
        <Input defaultValue="Night session" />
        <Field.Description>Saved with every bounce.</Field.Description>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>Sample rate</Field.Label>
        <Input defaultValue="22050" inputMode="numeric" />
        <Field.Error match>Pick 44100 or more: lower rates cannot be bounced to the master format.</Field.Error>
      </Field.Root>
    </div>
  ),
};

/** In a right-to-left container, the label and text start on the right and the icon leads the message there. */
export const RightToLeft: Story = {
  render: () => (
    <Field.Root invalid dir="rtl">
      <Field.Label>Tempo</Field.Label>
      <Input defaultValue="999" inputMode="numeric" />
      {/* No final full stop: in a right-to-left line, bidi rules would put it at the left end of Latin text. */}
      <Field.Error match>Enter a tempo from 20 to 300</Field.Error>
    </Field.Root>
  ),
};
