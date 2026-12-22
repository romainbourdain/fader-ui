import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Accordion, type AccordionRootProps } from './Accordion';

const p = { margin: 0 } as const;
const glass = {
  padding: '0.5rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

const sections = [
  {
    value: 'input',
    title: 'Input routing',
    body: 'Choose which input feeds this track. Mono inputs are panned to the centre until you move the pan knob.',
  },
  {
    value: 'monitoring',
    title: 'Monitoring',
    body: 'Hear the input while recording. Turn it off when your interface already monitors without latency.',
  },
  {
    value: 'metronome',
    title: 'Metronome',
    body: 'The click plays on the cue mix only, so it never ends up in the recording.',
  },
];

function Sections(props: AccordionRootProps<string> & { disabledItem?: string }) {
  const { disabledItem, ...rootProps } = props;
  return (
    <Accordion.Root<string> {...rootProps}>
      {sections.map((s) => (
        <Accordion.Item key={s.value} value={s.value} disabled={s.value === disabledItem}>
          <Accordion.Header>
            <Accordion.Trigger>{s.title}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>
            <p style={p}>{s.body}</p>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

const meta = {
  title: 'Navigation/Accordion',
  component: Accordion.Root,
  decorators: [(Story) => <div style={{ inlineSize: '24rem' }}><Story /></div>],
} satisfies Meta<typeof Accordion.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One item open: its chevron points up and its panel shows. */
export const Default: Story = {
  render: () => <Sections defaultValue={['input']} />,
};

/** Every item closed. */
export const Closed: Story = {
  render: () => <Sections />,
};

/** `multiple`: several items open at once. */
export const Multiple: Story = {
  render: () => <Sections multiple defaultValue={['input', 'metronome']} />,
};

/** A disabled item fades and cannot be opened; the others still work. */
export const DisabledItem: Story = {
  render: () => <Sections defaultValue={['input']} disabledItem="monitoring" />,
};

/** On a glass surface, the usual home of an accordion. */
export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Sections defaultValue={['monitoring']} />
    </div>
  ),
};

/** Right to left: the label starts at the right and the chevron sits at the left. */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Sections defaultValue={['input']} />
    </div>
  ),
};

/** Keyboard focus on a closed trigger: the two-tone ring round the whole row, drawn over the hairlines. */
export const Focused: Story = {
  render: () => <Sections defaultValue={['input']} />,
  play: ({ canvasElement }) => {
    canvasElement.querySelectorAll<HTMLElement>('button')[1]?.focus();
  },
};

/** Keyboard focus on a control at the top of an open panel: the panel clips its content, but not the ring. */
export const FocusedInPanel: Story = {
  render: () => (
    <Accordion.Root defaultValue={['input']}>
      <Accordion.Item value="input">
        <Accordion.Header>
          <Accordion.Trigger>Input routing</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.75rem' }}>
            <Button size="sm">Choose input</Button>
            <p style={p}>Mono inputs are panned to the centre until you move the pan knob.</p>
          </div>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="region"] button')?.focus();
  },
};
