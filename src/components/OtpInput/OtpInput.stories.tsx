import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../Field';
import { OtpInput, type OtpInputRootProps, type OtpInputSize } from './OtpInput';

const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

const boxes = (count: number) => Array.from({ length: count }, (_, index) => <OtpInput.Input key={index} />);

interface CodeProps extends Omit<OtpInputRootProps, 'length'> {
  label?: string;
  length?: number;
  /** Puts a separator in the middle of the row. */
  split?: boolean;
}

/** A six-box code in a field, labelled. */
function Code({ label = 'Verification code', length = 6, split = false, ...props }: CodeProps) {
  const half = Math.ceil(length / 2);
  return (
    <Field.Root>
      <Field.Label>{label}</Field.Label>
      <OtpInput.Root length={length} {...props}>
        {split ? (
          <>
            {boxes(half)}
            <OtpInput.Separator />
            {boxes(length - half)}
          </>
        ) : (
          boxes(length)
        )}
      </OtpInput.Root>
    </Field.Root>
  );
}

const meta = {
  title: 'Inputs/OtpInput',
  component: OtpInput.Root,
  args: { length: 6 },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  render: (args) => <Code {...args} />,
} satisfies Meta<typeof OtpInput.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = { args: { defaultValue: '482913' } };

/** Partly typed: the boxes after the last character stay empty. */
export const Partial: Story = { args: { defaultValue: '482' } };

export const WithSeparator: Story = {
  render: (args) => <Code {...args} split defaultValue="4829" />,
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {(['sm', 'md', 'lg'] as OtpInputSize[]).map((size) => (
        <Code key={size} label={`Code (${size})`} size={size} defaultValue="4829" />
      ))}
    </div>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <Field.Root>
      <Field.Label>Verification code</Field.Label>
      <OtpInput.Root length={6}>{boxes(6)}</OtpInput.Root>
      <Field.Description>Enter the six digits sent to your phone.</Field.Description>
    </Field.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid>
      <Field.Label>Verification code</Field.Label>
      <OtpInput.Root length={6} defaultValue="482913">
        {boxes(6)}
      </OtpInput.Root>
      <Field.Error match>This code has expired. Ask for a new one.</Field.Error>
    </Field.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field.Root disabled>
      <Field.Label>Verification code</Field.Label>
      <OtpInput.Root length={6} defaultValue="4829">
        {boxes(3)}
        <OtpInput.Separator />
        {boxes(3)}
      </OtpInput.Root>
    </Field.Root>
  ),
};

export const ReadOnly: Story = { args: { readOnly: true, defaultValue: '482913' } };

/** `mask` hides the characters, as in a password field. */
export const Masked: Story = {
  render: () => <Code label="PIN" length={4} mask defaultValue="4829" />,
};

/** `validationType="alphanumeric"` takes letters and digits. */
export const Alphanumeric: Story = {
  render: () => <Code label="Pairing code" validationType="alphanumeric" split defaultValue="K7Q2" />,
};

export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Code defaultValue="48" />
    </div>
  ),
};

/** The ring goes round the focused box only. */
export const Focused: Story = {
  args: { defaultValue: '48' },
  play: ({ canvasElement }) => {
    canvasElement.querySelectorAll('input')[2]?.focus();
  },
};

/**
 * In a right-to-left app (`dir="rtl"` and Base UI's `DirectionProvider`), the first box is on the
 * right and the arrow keys follow the reading direction.
 */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Code split defaultValue="4829" />
      </div>
    </DirectionProvider>
  ),
};
