import { Field } from '@base-ui/react/field';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from './Label';

// Glyph drawn for these stories (original work, see docs/standards/clean-room.md).
const Metronome = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 3h6l4 18H5L9 3ZM12 15l5-9M7 15h10" />
  </svg>
);

// The controls are plain, unstyled elements: fader-ui's Input and Checkbox are separate gaps.
const column = { display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-start' } as const;
const row = { display: 'flex', gap: '0.5rem', alignItems: 'center' } as const;

const meta = {
  title: 'Inputs/Label',
  component: Label,
  args: { children: 'Track name' },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHtmlFor: Story = {
  render: () => (
    <div style={row}>
      <input type="checkbox" id="label-story-click" />
      <Label htmlFor="label-story-click">Click on every beat</Label>
    </div>
  ),
};

export const InField: Story = {
  render: () => (
    <Field.Root style={column}>
      <Field.Label render={<Label />}>Track name</Field.Label>
      <Field.Control defaultValue="Bass take 3" />
    </Field.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field.Root disabled style={column}>
      <Field.Label render={<Label />}>Track name</Field.Label>
      <Field.Control defaultValue="Bass take 3" />
    </Field.Root>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <Field.Root style={column}>
      <Field.Label render={<Label />}>
        <Metronome />
        Tempo
      </Field.Label>
      <Field.Control defaultValue="120" inputMode="numeric" />
    </Field.Root>
  ),
};
