import { Field } from '@base-ui/react/field';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../Label';
import { Input } from './Input';

// Field help and error text are plain here: their styling belongs to the Field gap.
const column = { display: 'flex', flexDirection: 'column', gap: '0.5rem', inlineSize: '20rem' } as const;
const help = { margin: 0, color: 'var(--fader-color-text-muted)', fontSize: 'var(--fader-font-size-caption)' } as const;
const glass = {
  ...column,
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

const meta = {
  title: 'Inputs/Input',
  component: Input,
  args: { 'aria-label': 'Track name', placeholder: 'Untitled track' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  decorators: [(Story) => <div style={column}><Story /></div>],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = { args: { defaultValue: 'Bass take 3' } };

export const Sizes: Story = {
  render: () => (
    <>
      <Input size="sm" aria-label="Small" placeholder="Small" />
      <Input size="md" aria-label="Medium" placeholder="Medium" />
      <Input size="lg" aria-label="Large" placeholder="Large" />
    </>
  ),
};

export const InField: Story = {
  render: () => (
    <Field.Root style={column}>
      <Field.Label render={<Label />}>Track name</Field.Label>
      <Input defaultValue="Bass take 3" />
      <Field.Description style={help}>Shown on the channel strip.</Field.Description>
    </Field.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid style={column}>
      <Field.Label render={<Label />}>Tempo</Field.Label>
      <Input defaultValue="999" inputMode="numeric" />
      <Field.Error match style={{ ...help, color: 'var(--fader-color-text-danger)' }}>
        Enter a tempo from 20 to 300.
      </Field.Error>
    </Field.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field.Root disabled style={column}>
      <Field.Label render={<Label />}>Track name</Field.Label>
      <Input defaultValue="Bass take 3" />
    </Field.Root>
  ),
};

export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 'Bass take 3' } };

export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Input aria-label="Search" placeholder="Search tracks" />
      <Input aria-label="Track name" defaultValue="Bass take 3" />
    </div>
  ),
};

export const Focused: Story = {
  args: { defaultValue: 'Bass take 3' },
  play: ({ canvasElement }) => {
    canvasElement.querySelector('input')?.focus();
  },
};
