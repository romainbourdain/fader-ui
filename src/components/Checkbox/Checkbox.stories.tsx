import { Field } from '@base-ui/react/field';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../Label';
import { Checkbox } from './Checkbox';

const row = { display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' } as const;
const column = { display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' } as const;
// A wrapping label names the checkbox; the gap sits between box and text.
const item = { display: 'inline-flex', gap: '0.75rem', alignItems: 'center' } as const;
const glass = {
  ...column,
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

const meta = {
  title: 'Inputs/Checkbox',
  component: Checkbox,
  render: (args) => (
    <Label style={item}>
      <Checkbox {...args} />
      Click on every beat
    </Label>
  ),
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = { args: { defaultChecked: true } };

export const Indeterminate: Story = { args: { indeterminate: true } };

export const States: Story = {
  render: () => (
    <div style={row}>
      <Label style={item}>
        <Checkbox />
        Off
      </Label>
      <Label style={item}>
        <Checkbox defaultChecked />
        On
      </Label>
      <Label style={item}>
        <Checkbox indeterminate />
        Some
      </Label>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      <Label style={item}>
        <Checkbox disabled />
        Off
      </Label>
      <Label style={item}>
        <Checkbox disabled defaultChecked />
        On
      </Label>
    </div>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <div style={row}>
      <Label style={item}>
        <Checkbox readOnly />
        Off
      </Label>
      <Label style={item}>
        <Checkbox readOnly defaultChecked />
        On
      </Label>
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid style={column}>
      <Field.Label render={<Label />} style={item}>
        <Checkbox />
        I own the rights to this sample
      </Field.Label>
      <Field.Error
        match
        style={{ margin: 0, color: 'var(--fader-color-text-danger)', fontSize: 'var(--fader-font-size-caption)' }}
      >
        Confirm before uploading.
      </Field.Error>
    </Field.Root>
  ),
};

export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Label style={item}>
        <Checkbox defaultChecked />
        Snap to grid
      </Label>
      <Label style={item}>
        <Checkbox />
        Show waveforms
      </Label>
      <Label style={item}>
        <Checkbox indeterminate />
        All tracks
      </Label>
    </div>
  ),
};

export const Focused: Story = {
  args: { defaultChecked: true },
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="checkbox"]')?.focus();
  },
};
