import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../Field';
import { Input } from '../Input';
import { Textarea } from './Textarea';

const column = { display: 'flex', flexDirection: 'column', gap: '0.5rem', inlineSize: '20rem' } as const;
const glass = {
  ...column,
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

const notes = 'Bass take 3: tighten the second chorus.\nRe-record the last bar with the pick.';

const meta = {
  title: 'Inputs/Textarea',
  component: Textarea,
  args: { 'aria-label': 'Session notes', placeholder: 'Notes for this take' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  decorators: [(Story) => <div style={column}><Story /></div>],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = { args: { defaultValue: notes } };

/** One row of each size is as tall as the Input of that size (checked in Chromium), so the two line up in a form. */
export const Sizes: Story = {
  render: () => (
    <>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', gap: '0.5rem', alignItems: 'start' }}>
          <Input size={size} aria-label={`${size} input`} placeholder="Input" />
          <Textarea size={size} rows={1} aria-label={`${size} textarea`} placeholder="Textarea" />
        </div>
      ))}
    </>
  ),
};

export const InField: Story = {
  render: () => (
    <Field.Root>
      <Field.Label>Session notes</Field.Label>
      <Textarea defaultValue={notes} />
      <Field.Description>Saved with the take, not exported.</Field.Description>
    </Field.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid>
      <Field.Label>Liner notes</Field.Label>
      <Textarea defaultValue="tbd" />
      <Field.Error match>Write at least 20 characters for the release page.</Field.Error>
    </Field.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field.Root disabled>
      <Field.Label>Session notes</Field.Label>
      <Textarea defaultValue={notes} />
    </Field.Root>
  ),
};

export const ReadOnly: Story = { args: { readOnly: true, defaultValue: notes } };

export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Textarea aria-label="Comment" placeholder="Add a comment" rows={2} />
      <Textarea aria-label="Session notes" defaultValue={notes} />
    </div>
  ),
};

export const Focused: Story = {
  args: { defaultValue: notes },
  play: ({ canvasElement }) => {
    canvasElement.querySelector('textarea')?.focus();
  },
};

/** In a right-to-left container, the text starts on the right and the resize grip moves to the left corner. */
export const RightToLeft: Story = {
  render: () => (
    <Field.Root dir="rtl">
      <Field.Label>Session notes</Field.Label>
      {/* No final full stop: in a right-to-left line, bidi rules would put it at the left end of Latin text. */}
      <Textarea defaultValue="Tighten the second chorus" />
    </Field.Root>
  ),
};
