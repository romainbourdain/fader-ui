import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Collapsible, type CollapsibleRootProps } from './Collapsible';

const list = { margin: 0, paddingInlineStart: '1.25rem' } as const;
const glass = {
  padding: '0.5rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

function Inserts(props: CollapsibleRootProps) {
  return (
    <Collapsible.Root {...props}>
      <Collapsible.Trigger>Three more inserts</Collapsible.Trigger>
      <Collapsible.Panel>
        <ul style={list}>
          <li>Tape saturation</li>
          <li>Plate reverb</li>
          <li>Bus compressor</li>
        </ul>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

const meta = {
  title: 'Navigation/Collapsible',
  component: Collapsible.Root,
  decorators: [(Story) => <div style={{ inlineSize: '20rem' }}><Story /></div>],
} satisfies Meta<typeof Collapsible.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Closed: only the trigger shows, its chevron pointing down. */
export const Default: Story = {
  render: () => <Inserts />,
};

/** Open: the chevron points up and the panel shows below the trigger. */
export const Open: Story = {
  render: () => <Inserts defaultOpen />,
};

/** Disabled: the trigger fades and cannot be pressed. */
export const Disabled: Story = {
  render: () => <Inserts disabled />,
};

/** On a glass surface. */
export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Inserts defaultOpen />
    </div>
  ),
};

/** Right to left: the label starts at the right and the chevron sits at the left. */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Inserts defaultOpen />
    </div>
  ),
};

/** Keyboard focus on the trigger: the two-tone ring round the whole row. */
export const Focused: Story = {
  render: () => <Inserts />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('button')?.focus();
  },
};

/** Keyboard focus on a control at the top of the open panel: the panel clips its content, but not the ring. */
export const FocusedInPanel: Story = {
  render: () => (
    <Collapsible.Root defaultOpen>
      <Collapsible.Trigger>Input routing</Collapsible.Trigger>
      <Collapsible.Panel>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.75rem' }}>
          <Button size="sm">Choose input</Button>
          <p style={{ margin: 0 }}>Mono inputs are panned to the centre until you move the pan knob.</p>
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelectorAll<HTMLElement>('button')[1]?.focus();
  },
};
