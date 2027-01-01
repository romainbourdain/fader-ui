import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../Card';
import { Tabs } from './Tabs';

// Glyphs drawn for these stories (original work, see docs/standards/clean-room.md).
const Wave = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12h3l3-7 4 14 3-7h5" />
  </svg>
);
const Sliders = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 4v16M12 4v16M18 4v16M4 15h4M10 8h4M16 12h4" />
  </svg>
);
const Dot = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="7" />
    <circle cx="12" cy="12" r="2" fill="currentColor" />
  </svg>
);

const text = { margin: 0 } as const;
// Beside a column of tabs a panel starts at the top of the list. The stories' own line of text is moved down
// onto the first tab's label: half of what a tab is taller than a line of text.
const textBeside = { margin: 0, paddingBlockStart: 'calc((var(--fader-control-block-size-md) - 1lh) / 2)' } as const;

const sections = [
  { value: 'mixer', label: 'Mixer', body: 'Eight channels, two buses and the master.' },
  { value: 'effects', label: 'Effects', body: 'Reverb on bus A, a tape delay on bus B.' },
  { value: 'routing', label: 'Routing', body: 'Inputs 1 and 2 feed channel 1; the click goes to the cue mix.' },
];

const meta = {
  title: 'Navigation/Tabs',
  component: Tabs.Root,
  args: { defaultValue: 'mixer' },
  render: (args) => (
    <Tabs.Root {...args}>
      <Tabs.List aria-label="Session">
        {sections.map((s) => (
          <Tabs.Tab key={s.value} value={s.value}>
            {s.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {sections.map((s) => (
        <Tabs.Panel key={s.value} value={s.value}>
          <p style={args.orientation === 'vertical' ? textBeside : text}>{s.body}</p>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  ),
} satisfies Meta<typeof Tabs.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The first tab active: its label in the text tone over an underline, the others muted. No tab changes weight. */
export const Default: Story = {};

/** A tab further along active: the underline sits under it. */
export const LastActive: Story = { args: { defaultValue: 'routing' } };

export const WithIcons: Story = {
  render: (args) => (
    <Tabs.Root {...args} defaultValue="eq">
      <Tabs.List aria-label="Channel">
        <Tabs.Tab value="input">
          <Dot />
          Input
        </Tabs.Tab>
        <Tabs.Tab value="eq">
          <Sliders />
          EQ
        </Tabs.Tab>
        <Tabs.Tab value="scope">
          <Wave />
          Scope
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="input">
        <p style={text}>Gain, phase and the high-pass filter.</p>
      </Tabs.Panel>
      <Tabs.Panel value="eq">
        <p style={text}>Four bands, each with its own gain, frequency and width.</p>
      </Tabs.Panel>
      <Tabs.Panel value="scope">
        <p style={text}>The waveform of the last two seconds.</p>
      </Tabs.Panel>
    </Tabs.Root>
  ),
};

/**
 * A column beside its panels: the underline becomes a bar along the active tab's leading edge, as long as its
 * row is tall. The tabs take the widest one's width and their labels line up at the start; Up and Down
 * arrows move between them.
 */
export const Vertical: Story = {
  args: { orientation: 'vertical', defaultValue: 'effects' },
};

/** One tab disabled: it fades and cannot be activated. Base UI keeps it focusable, so the arrow keys still stop on it. */
export const Disabled: Story = {
  render: (args) => (
    <Tabs.Root {...args}>
      <Tabs.List aria-label="Session">
        <Tabs.Tab value="mixer">Mixer</Tabs.Tab>
        <Tabs.Tab value="effects" disabled>
          Effects
        </Tabs.Tab>
        <Tabs.Tab value="routing">Routing</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="mixer">
        <p style={text}>Eight channels, two buses and the master.</p>
      </Tabs.Panel>
    </Tabs.Root>
  ),
};

/** The usual setting: tabs at the top of a glass card, with the panel as its body. */
export const InCard: Story = {
  render: (args) => (
    <div style={{ inlineSize: '24rem' }}>
      <Card.Root>
        <Card.Header>
          <Card.Title>Session</Card.Title>
        </Card.Header>
        <Card.Body>
          <Tabs.Root {...args}>
            <Tabs.List aria-label="Session">
              {sections.map((s) => (
                <Tabs.Tab key={s.value} value={s.value}>
                  {s.label}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {sections.map((s) => (
              <Tabs.Panel key={s.value} value={s.value}>
                <p style={text}>{s.body}</p>
              </Tabs.Panel>
            ))}
          </Tabs.Root>
        </Card.Body>
      </Card.Root>
    </div>
  ),
};

/**
 * In a right-to-left container, the first tab sits on the right and the underline follows the active tab.
 * The arrow keys follow Base UI's `DirectionProvider`, not the `dir` attribute; with both, as here,
 * Arrow Left moves to the next tab.
 */
export const RightToLeft: Story = {
  args: { defaultValue: 'effects' },
  render: (args) => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">{meta.render(args)}</div>
    </DirectionProvider>
  ),
};

/** The same column in a right-to-left container: the bar is on the right, the tabs' leading edge. */
export const VerticalRightToLeft: Story = {
  args: { orientation: 'vertical', defaultValue: 'effects' },
  render: (args) => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">{meta.render(args)}</div>
    </DirectionProvider>
  ),
};

// Keyboard focus on the active tab: the two-tone ring round the tab, its underline inside.
export const Focused: Story = {
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')?.focus();
  },
};

// Keyboard focus on the tab before the active one: its ring stays clear of the active tab's underline.
export const FocusedBesideActive: Story = {
  args: { defaultValue: 'effects' },
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="tab"]')?.focus();
  },
};

// Keyboard focus on the panel (Tab from the active tab lands there): the same ring around it.
export const FocusedPanel: Story = {
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="tabpanel"]')?.focus();
  },
};

// Keyboard focus in a column, on the tab above the active one: its ring reaches onto the next row and stays drawn over the bar.
export const FocusedVertical: Story = {
  args: { orientation: 'vertical', defaultValue: 'effects' },
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="tab"]')?.focus();
  },
};
