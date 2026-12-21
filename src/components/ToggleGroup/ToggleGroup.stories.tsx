import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toggle } from '../Toggle';
import { ToggleGroup } from './ToggleGroup';

// Glyphs drawn for these stories (original work, see docs/standards/clean-room.md).
const Bars = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 18V10M12 18V6M18 18v-5" />
  </svg>
);
const Wave = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12h3l3-7 4 14 3-7h5" />
  </svg>
);
const Grid = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
  </svg>
);

const column = { display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' } as const;

const meta = {
  title: 'Actions/ToggleGroup',
  component: ToggleGroup,
  args: { 'aria-label': 'Grid', defaultValue: ['1/8'] },
  render: (args) => (
    <ToggleGroup {...args}>
      <Toggle value="1/4">1/4</Toggle>
      <Toggle value="1/8">1/8</Toggle>
      <Toggle value="1/16">1/16</Toggle>
    </ToggleGroup>
  ),
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One on at a time: turning another toggle on turns the first off. */
export const Default: Story = {};

/** Nothing on yet: the bed with three bare labels. */
export const NoneOn: Story = { args: { defaultValue: [] } };

/** Several on at once. */
export const Multiple: Story = {
  args: { 'aria-label': 'Tracks', multiple: true, defaultValue: ['solo', 'rec'] },
  render: (args) => (
    <ToggleGroup {...args}>
      <Toggle value="solo">Solo</Toggle>
      <Toggle value="mute">Mute</Toggle>
      <Toggle value="rec">Rec</Toggle>
    </ToggleGroup>
  ),
};

export const WithIcons: Story = {
  args: { 'aria-label': 'View', defaultValue: ['wave'] },
  render: (args) => (
    <ToggleGroup {...args}>
      <Toggle value="bars">
        <Bars />
        Bars
      </Toggle>
      <Toggle value="wave">
        <Wave />
        Wave
      </Toggle>
      <Toggle value="grid">
        <Grid />
        Grid
      </Toggle>
    </ToggleGroup>
  ),
};

/** The size is set on each toggle; the bed adds the same padding around every size. */
export const Sizes: Story = {
  render: () => (
    <div style={column}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <ToggleGroup key={size} aria-label={`Grid, ${size}`} defaultValue={['1/8']}>
          <Toggle size={size} value="1/4">
            1/4
          </Toggle>
          <Toggle size={size} value="1/8">
            1/8
          </Toggle>
          <Toggle size={size} value="1/16">
            1/16
          </Toggle>
        </ToggleGroup>
      ))}
    </div>
  ),
};

/** A column: the toggles take the width of the widest one; Up and Down arrows move between them. */
export const Vertical: Story = {
  args: { 'aria-label': 'Filter', orientation: 'vertical', defaultValue: ['band'] },
  render: (args) => (
    <ToggleGroup {...args}>
      <Toggle value="low">Low cut</Toggle>
      <Toggle value="band">Band</Toggle>
      <Toggle value="high">High cut</Toggle>
    </ToggleGroup>
  ),
};

/** The whole group disabled, then one toggle disabled in an active group. */
export const Disabled: Story = {
  render: () => (
    <div style={column}>
      <ToggleGroup aria-label="Grid" disabled defaultValue={['1/8']}>
        <Toggle value="1/4">1/4</Toggle>
        <Toggle value="1/8">1/8</Toggle>
        <Toggle value="1/16">1/16</Toggle>
      </ToggleGroup>
      <ToggleGroup aria-label="Grid with triplets" defaultValue={['1/8']}>
        <Toggle value="1/4">1/4</Toggle>
        <Toggle value="1/8">1/8</Toggle>
        <Toggle value="1/8t" disabled>
          1/8T
        </Toggle>
      </ToggleGroup>
    </div>
  ),
};

// The usual setting: a group on a glass surface (drawn here with the surface tokens; Card comes later).
export const OnGlass: Story = {
  render: (args) => (
    <div
      style={{
        padding: '1rem',
        borderRadius: 'var(--fader-radius-panel)',
        border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
        outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
        background: 'var(--fader-color-glass-surface)',
      }}
    >
      <ToggleGroup {...args}>
        <Toggle value="1/4">1/4</Toggle>
        <Toggle value="1/8">1/8</Toggle>
        <Toggle value="1/16">1/16</Toggle>
      </ToggleGroup>
    </div>
  ),
};

/**
 * In a right-to-left container, the first toggle sits on the right. The arrow keys follow Base UI's
 * `DirectionProvider`, not the `dir` attribute; with both, as here, Arrow Left moves to the next toggle.
 */
export const RightToLeft: Story = {
  render: (args) => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <ToggleGroup {...args}>
          <Toggle value="1/4">1/4</Toggle>
          <Toggle value="1/8">1/8</Toggle>
          <Toggle value="1/16">1/16</Toggle>
        </ToggleGroup>
      </div>
    </DirectionProvider>
  ),
};

// Keyboard focus on the on toggle: the two-tone ring outside its plate, drawn over the bed and its neighbours.
export const Focused: Story = {
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
  },
};

// Focus beside another on toggle: the ring reaches onto the next plate and stays drawn on top of it.
export const FocusedBesideOn: Story = {
  args: { 'aria-label': 'Tracks', multiple: true, defaultValue: ['solo', 'mute'] },
  render: (args) => (
    <ToggleGroup {...args}>
      <Toggle value="solo">Solo</Toggle>
      <Toggle value="mute">Mute</Toggle>
      <Toggle value="rec">Rec</Toggle>
    </ToggleGroup>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
  },
};
