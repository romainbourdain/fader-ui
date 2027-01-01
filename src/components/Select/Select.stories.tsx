import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Field } from '../Field';
import { Select, type SelectPopupProps, type SelectTriggerSize } from './Select';

const rates = [
  { value: '44100', label: '44.1 kHz' },
  { value: '48000', label: '48 kHz' },
  { value: '88200', label: '88.2 kHz' },
  { value: '96000', label: '96 kHz' },
  { value: '192000', label: '192 kHz' },
];

const outputs = [
  { value: 'main', label: 'Main out 1–2' },
  { value: 'phones', label: 'Headphones' },
  { value: 'bus-a', label: 'Bus A' },
  { value: 'bus-b', label: 'Bus B' },
  { value: 'none', label: 'No output' },
];

const column = { display: 'flex', flexDirection: 'column', gap: '0.5rem', inlineSize: '16rem' } as const;
const glass = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

// The stories portal their lists into the story itself rather than into <body>, so the visual
// tests' screenshot and axe run (which only cover the story root) include the open list. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

/**
 * Room for an open list below the trigger, and the list's container.
 *
 * The open select is modal: Base UI covers the page with a transparent layer, cut out around the
 * trigger, and puts hidden focus guards (`aria-hidden`, `tabindex="0"`) next to the trigger and
 * around the list. axe reports those guards as "incomplete" when it sees a modal layer at all five
 * of its sample points, and as a violation when a sample point falls in the cut-out. The top padding
 * keeps the trigger below the upper sample points (12.5 % of the viewport's height), as most
 * triggers in an app would be.
 */
function Stage({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative' }}>
        <div style={{ ...column, minBlockSize: '19rem', paddingBlockStart: '4rem', ...style }}>{children}</div>
        <div ref={ref} />
      </div>
    </StageContext>
  );
}

/** The list, in the stage when there is one; otherwise at the end of <body> (Base UI waits forever for a `null` container). */
function Popup(props: SelectPopupProps) {
  const stage = use(StageContext);
  return <Select.Popup container={stage ?? undefined} {...props} />;
}

interface ExampleProps {
  label?: string;
  placeholder?: string;
  size?: SelectTriggerSize;
  children?: ReactNode;
}

/** The trigger and its label; the list is the children (rates by default). */
function Example({ label = 'Sample rate', placeholder = 'Choose a rate', size = 'md', children }: ExampleProps) {
  return (
    <>
      <Select.Label>{label}</Select.Label>
      <Select.Trigger size={size}>
        <Select.Value placeholder={placeholder} />
        <Select.Icon />
      </Select.Trigger>
      {children ?? (
        <Popup>
          {rates.map((rate) => (
            <Select.Item key={rate.value} value={rate.value}>
              {rate.label}
            </Select.Item>
          ))}
        </Popup>
      )}
    </>
  );
}

const meta = {
  title: 'Inputs/Select',
  component: Select.Root,
  decorators: [(Story) => <div style={column}>{Story()}</div>],
} satisfies Meta<typeof Select.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Nothing chosen yet: the placeholder in muted text. */
export const Default: Story = {
  render: () => (
    <Select.Root items={rates}>
      <Example />
    </Select.Root>
  ),
};

export const Filled: Story = {
  render: () => (
    <Select.Root items={rates} defaultValue="48000">
      <Example />
    </Select.Root>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} style={column}>
          <Select.Root items={rates} defaultValue="48000">
            <Example label={`Size ${size}`} size={size} />
          </Select.Root>
        </div>
      ))}
    </div>
  ),
};

/** Open, with the chosen option checked and highlighted. */
export const Open: Story = {
  render: () => (
    <Stage>
      <Select.Root items={rates} defaultValue="48000" defaultOpen>
        <Example />
      </Select.Root>
    </Stage>
  ),
};

/** The highlight moved off the chosen option (the Down arrow key): the plate and marker move, the check stays. */
export const Highlighted: Story = {
  render: () => (
    <Stage>
      <Select.Root items={rates} defaultValue="48000" defaultOpen>
        <Example />
      </Select.Root>
    </Stage>
  ),
  play: async ({ canvasElement }) => {
    const highlighted = () => canvasElement.querySelector('[role="option"][data-highlighted]');
    for (let i = 0; i < 50 && !highlighted(); i++) await new Promise((resolve) => setTimeout(resolve, 20));
    highlighted()?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
  },
};

/** Options under group headings, with a separator before an option that stands apart. */
export const Groups: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '25rem' }}>
      <Select.Root items={outputs} defaultValue="phones" defaultOpen>
        <Example label="Output" placeholder="Choose an output">
          <Popup>
            <Select.Group>
              <Select.GroupLabel>Hardware</Select.GroupLabel>
              <Select.Item value="main">Main out 1–2</Select.Item>
              <Select.Item value="phones">Headphones</Select.Item>
            </Select.Group>
            <Select.Group>
              <Select.GroupLabel>Buses</Select.GroupLabel>
              <Select.Item value="bus-a">Bus A</Select.Item>
              <Select.Item value="bus-b">Bus B</Select.Item>
            </Select.Group>
            <Select.Separator />
            <Select.Item value="none">No output</Select.Item>
          </Popup>
        </Example>
      </Select.Root>
    </Stage>
  ),
};

/** Options that cannot be chosen fade, and the keyboard skips them. */
export const DisabledItems: Story = {
  render: () => (
    <Stage>
      <Select.Root items={rates} defaultValue="44100" defaultOpen>
        <Example>
          <Popup>
            {rates.map((rate) => (
              <Select.Item key={rate.value} value={rate.value} disabled={Number(rate.value) > 48000}>
                {rate.label}
              </Select.Item>
            ))}
          </Popup>
        </Example>
      </Select.Root>
    </Stage>
  ),
};

/** A list taller than the room below the trigger scrolls inside the glass. */
export const LongList: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '26rem' }}>
      <Select.Root defaultValue="Track 3" defaultOpen>
        <Example label="Track" placeholder="Choose a track">
          {/* Keeps the list's foot inside the screenshot: the room it may take ends 8rem above the viewport's foot. */}
          <Popup collisionPadding={{ bottom: 128 }}>
            {Array.from({ length: 24 }, (_, i) => `Track ${i + 1}`).map((track) => (
              <Select.Item key={track} value={track}>
                {track}
              </Select.Item>
            ))}
          </Popup>
        </Example>
      </Select.Root>
    </Stage>
  ),
};

/** In a field: `Select.Label` names the trigger, and the field's description is linked to it. */
export const InField: Story = {
  render: () => (
    <Field.Root>
      <Select.Root items={rates} defaultValue="48000" name="rate">
        <Example />
      </Select.Root>
      <Field.Description>Used for every new recording.</Field.Description>
    </Field.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid>
      <Select.Root items={rates} defaultValue="44100">
        <Example />
      </Select.Root>
      <Field.Error match>Pick 48 kHz or more for video projects.</Field.Error>
    </Field.Root>
  ),
};

/** A disabled field fades its label and trigger, and the list cannot be opened. */
export const Disabled: Story = {
  render: () => (
    <Field.Root disabled>
      <Select.Root items={rates} defaultValue="48000">
        <Example />
      </Select.Root>
    </Field.Root>
  ),
};

/** Read-only: on the surface tint with its edge kept; the list opens but nothing can be chosen. */
export const ReadOnly: Story = {
  render: () => (
    <Select.Root items={rates} defaultValue="48000" readOnly>
      <Example />
    </Select.Root>
  ),
};

/** On a glass surface: the fill is a step away from the glass, with a chosen value and with the placeholder. */
export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <div style={{ ...column, inlineSize: 'auto' }}>
        <Select.Root items={rates} defaultValue="48000">
          <Example />
        </Select.Root>
      </div>
      <div style={{ ...column, inlineSize: 'auto' }}>
        <Select.Root items={rates}>
          <Example label="Bounce rate" />
        </Select.Root>
      </div>
    </div>
  ),
};

export const Focused: Story = {
  render: () => (
    <Select.Root items={rates} defaultValue="48000">
      <Example />
    </Select.Root>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus();
  },
};

/** With `alignItemWithTrigger`, the list covers the trigger and the chosen option sits over its value. */
export const AlignedWithTrigger: Story = {
  render: () => (
    <Stage>
      <Select.Root items={rates} defaultValue="88200" defaultOpen>
        <Example>
          <Popup alignItemWithTrigger>
            {rates.map((rate) => (
              <Select.Item key={rate.value} value={rate.value}>
                {rate.label}
              </Select.Item>
            ))}
          </Popup>
        </Example>
      </Select.Root>
    </Stage>
  ),
};

/**
 * In a right-to-left app (`dir="rtl"` and Base UI's `DirectionProvider`), the icon and the check sit
 * on the left, and the highlight marker on the right.
 */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={column}>
        <Stage>
          {/* Labels that start with a letter: a leading number would be moved to the right end by bidi rules. */}
          <Select.Root items={outputs} defaultValue="phones" defaultOpen>
            <Example label="Output" placeholder="Choose an output">
              <Popup>
                {outputs.map((output) => (
                  <Select.Item key={output.value} value={output.value}>
                    {output.label}
                  </Select.Item>
                ))}
              </Popup>
            </Example>
          </Select.Root>
        </Stage>
      </div>
    </DirectionProvider>
  ),
};
