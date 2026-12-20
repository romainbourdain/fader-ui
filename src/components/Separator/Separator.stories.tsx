import type { Meta, StoryObj } from '@storybook/react-vite';
import { Separator } from './Separator';

const text = { margin: 0, color: 'var(--fader-color-text)', fontFamily: 'var(--fader-font-family-sans)' } as const;
const muted = { ...text, color: 'var(--fader-color-text-muted)', fontSize: 'var(--fader-font-size-caption)' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

const meta = {
  title: 'Layout/Separator',
  component: Separator,
  argTypes: { orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] } },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', inlineSize: '20rem' }}>
      <div>
        <p style={text}>Bass take 3</p>
        <p style={muted}>Recorded 12 minutes ago</p>
      </div>
      <Separator {...args} />
      <p style={text}>Drums, room mic</p>
    </div>
  ),
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', blockSize: '1.5rem' }}>
      <p style={text}>120 BPM</p>
      <Separator {...args} />
      <p style={text}>4/4</p>
      <Separator {...args} />
      <p style={text}>C minor</p>
    </div>
  ),
};

export const OnGlass: Story = {
  render: () => (
    <div style={{ ...glass, display: 'flex', flexDirection: 'column', gap: '0.75rem', inlineSize: '20rem' }}>
      <p style={text}>Track settings</p>
      <Separator />
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', blockSize: '1.5rem' }}>
        <p style={muted}>Input 1</p>
        <Separator orientation="vertical" />
        <p style={muted}>Mono</p>
      </div>
    </div>
  ),
};
