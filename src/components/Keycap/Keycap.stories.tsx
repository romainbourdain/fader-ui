import type { Meta, StoryObj } from '@storybook/react-vite';
import { Keycap } from './Keycap';

// Glyphs drawn for these stories (original work, see docs/standards/clean-room.md).
const Spark = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
  </svg>
);
const Wave = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <path d="M2 12h3l2-6 4 12 3-9 2 3h6" />
  </svg>
);
const Dot = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="7" />
  </svg>
);

const meta = {
  title: 'Hardware/Keycap',
  component: Keycap,
  args: { children: 'Synth' },
  argTypes: {
    // `neutral` stands for no tone: the default neutral material, cream in both themes.
    tone: {
      control: 'inline-radio',
      options: ['neutral', 'cream', 'ink', 'teal', 'coral', 'orange', 'lilac'],
      mapping: { neutral: undefined },
    },
  },
} satisfies Meta<typeof Keycap>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Pressed: Story = { args: { defaultPressed: true, icon: <Spark /> } };

export const Tones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Keycap tone="teal" icon={<Spark />} defaultPressed>
        Synth
      </Keycap>
      <Keycap tone="coral" icon={<Wave />}>
        Bass
      </Keycap>
      <Keycap tone="orange" icon={<Dot />}>
        Record
      </Keycap>
      <Keycap tone="cream" icon={<Wave />}>
        Drums
      </Keycap>
      <Keycap tone="lilac" icon={<Dot />}>
        Voice
      </Keycap>
      <Keycap tone="ink" icon={<Dot />}>
        Lights
      </Keycap>
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true, icon: <Wave /> } };

// Keyboard focus: the two-tone ring goes round the face and the wall.
export const Focused: Story = {
  args: { tone: 'orange', icon: <Spark /> },
  play: ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus();
  },
};

// Focused and latched, as after pressing Space: the ring follows the key down while the wall
// stays put, so the gap below the wall is wider than at rest (intended).
export const FocusedLatched: Story = {
  args: { tone: 'orange', icon: <Spark />, defaultPressed: true },
  play: ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus();
  },
};
