import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

// Glyphs drawn for these stories (original work, see docs/standards/clean-room.md).
const Plus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const row = { display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' } as const;

const meta = {
  title: 'Actions/Button',
  component: Button,
  args: { children: 'Save changes' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'destructive'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      <Button variant="primary">Publish</Button>
      <Button variant="secondary">Save draft</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete track</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={row}>
      <Button variant="primary">
        <Plus />
        New session
      </Button>
      <Button>
        Continue
        <Arrow />
      </Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      <Button variant="primary" disabled>
        Publish
      </Button>
      <Button disabled>Save draft</Button>
      <Button variant="destructive" disabled>
        Delete track
      </Button>
    </div>
  ),
};

// The usual setting: buttons on a glass surface (drawn here with the surface tokens; Card comes later).
export const OnGlass: Story = {
  render: () => (
    <div
      style={{
        ...row,
        padding: '1rem',
        borderRadius: 'var(--fader-radius-panel)',
        border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
        outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
        background: 'var(--fader-color-glass-surface)',
      }}
    >
      <Button variant="primary">Publish</Button>
      <Button>Save draft</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete track</Button>
    </div>
  ),
};

// Keyboard focus: the two-tone ring.
export const Focused: Story = {
  args: { variant: 'primary', children: 'Publish' },
  play: ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus();
  },
};
