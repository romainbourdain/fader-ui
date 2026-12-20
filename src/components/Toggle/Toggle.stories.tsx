import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toggle } from './Toggle';

// Glyph drawn for these stories (original work, see docs/standards/clean-room.md).
const Loop = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 11V9a3 3 0 0 1 3-3h12l-3-3M20 13v2a3 3 0 0 1-3 3H5l3 3" />
  </svg>
);

const row = { display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' } as const;

const meta = {
  title: 'Actions/Toggle',
  component: Toggle,
  args: { children: 'Metronome' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const On: Story = { args: { defaultPressed: true } };

export const OffAndOn: Story = {
  render: () => (
    <div style={row}>
      <Toggle>
        <Loop />
        Loop
      </Toggle>
      <Toggle defaultPressed>
        <Loop />
        Loop
      </Toggle>
      <Toggle defaultPressed>Solo</Toggle>
      <Toggle>Mute</Toggle>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Toggle size="sm" defaultPressed>
        Small
      </Toggle>
      <Toggle size="md" defaultPressed>
        Medium
      </Toggle>
      <Toggle size="lg" defaultPressed>
        Large
      </Toggle>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      <Toggle disabled>Mute</Toggle>
      <Toggle disabled defaultPressed>
        Solo
      </Toggle>
    </div>
  ),
};

// The usual setting: toggles on a glass surface (drawn here with the surface tokens; Card comes later).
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
      <Toggle defaultPressed>Solo</Toggle>
      <Toggle>Mute</Toggle>
      <Toggle defaultPressed>
        <Loop />
        Loop
      </Toggle>
    </div>
  ),
};

// Keyboard focus on an on toggle: the two-tone ring outside the plate's edge.
export const Focused: Story = {
  args: { defaultPressed: true, children: 'Solo' },
  play: ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus();
  },
};
