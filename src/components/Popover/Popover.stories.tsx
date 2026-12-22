import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useRef, type CSSProperties, type ReactElement, type ReactNode, type RefObject } from 'react';
import { Button } from '../Button';
import { Field } from '../Field';
import { Input } from '../Input';
import { Popover, type PopoverPositionerProps } from './Popover';

// Glyphs drawn for these stories (original work, see docs/standards/clean-room.md).
const TuneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 4v16M12 4v16M18 4v16" />
    <path d="M4 15h4M10 8h4M16 13h4" strokeWidth="3" />
  </svg>
);
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

// The stories portal their popovers into the story itself rather than into <body>, so the visual
// tests' axe run (which only checks the story root) also checks the open popup. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

function Stage({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative' }}>
        <div style={{ display: 'grid', placeItems: 'start center', minBlockSize: '14rem', ...style }}>{children}</div>
        <div ref={ref} />
      </div>
    </StageContext>
  );
}

interface ExampleProps {
  trigger: ReactElement;
  side?: PopoverPositionerProps['side'];
  arrow?: boolean;
  /** Keep the popover open (controlled), for stories that show several at once. */
  pinned?: boolean;
  /** Names the popup when it has no `Popover.Title`. */
  label?: string;
  /**
   * Let Base UI move focus into the popup as it opens, as it does in an app. Off by default, so the
   * screenshot shows the popup at rest and several open popovers do not take focus from each other.
   */
  focus?: boolean;
  children: ReactNode;
}

/** One popover, open from the start so the screenshot is deterministic. */
function Example({ trigger, side, arrow = false, pinned = false, label, focus = false, children }: ExampleProps) {
  const stage = use(StageContext);
  return (
    <Popover.Root {...(pinned ? { open: true } : { defaultOpen: true })}>
      <Popover.Trigger render={trigger} />
      <Popover.Portal container={stage}>
        <Popover.Positioner side={side}>
          <Popover.Popup aria-label={label} initialFocus={focus}>
            {arrow && <Popover.Arrow />}
            {children}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

const meta = {
  title: 'Overlays/Popover',
  component: Popover.Root,
} satisfies Meta<typeof Popover.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Stage>
      <Example trigger={<Button>Latency</Button>}>
        <Popover.Title>Input latency</Popover.Title>
        <Popover.Description>
          The time between playing a note and hearing it. Lower the buffer size to shorten it.
        </Popover.Description>
      </Example>
    </Stage>
  ),
};

export const WithArrow: Story = {
  render: () => (
    <Stage>
      <Example arrow trigger={<Button>Latency</Button>}>
        <Popover.Title>Input latency</Popover.Title>
        <Popover.Description>
          The time between playing a note and hearing it. Lower the buffer size to shorten it.
        </Popover.Description>
      </Example>
    </Stage>
  ),
};

/**
 * When nothing inside can take focus, Base UI focuses the popup itself as it opens. After a key press
 * the popup shows the focus ring (here the page has had no pointer input, so the browser shows it too).
 */
export const Focused: Story = {
  render: () => (
    <Stage>
      <Example focus trigger={<Button>Latency</Button>}>
        <Popover.Title>Input latency</Popover.Title>
        <Popover.Description>
          The time between playing a note and hearing it. Lower the buffer size to shorten it.
        </Popover.Description>
      </Example>
    </Stage>
  ),
};

/**
 * A few controls in a popover, with a close button in the corner. Base UI moves focus to the first
 * one (here the close button) when it opens, and back to the trigger when it closes.
 */
export const WithForm: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '20rem' }}>
      <Example arrow focus trigger={<Button aria-label="Track settings"><TuneIcon /></Button>}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--fader-space-2)' }}>
          <Popover.Title>Track settings</Popover.Title>
          <Popover.Close render={<Button variant="ghost" size="sm" aria-label="Close" />}>
            <CloseIcon />
          </Popover.Close>
        </div>
        <Field.Root>
          <Field.Label>Name</Field.Label>
          <Input defaultValue="Bass take 3" />
        </Field.Root>
        <Field.Root>
          <Field.Label>Tempo</Field.Label>
          <Input defaultValue="120" inputMode="numeric" />
          <Field.Description>Beats per minute.</Field.Description>
        </Field.Root>
      </Example>
    </Stage>
  ),
};

/** The arrow on each side. Base UI flips a popover to the opposite side when its own side has no room. */
export const Sides: Story = {
  render: () => (
    <Stage style={{ gridTemplateColumns: 'repeat(2, 22rem)', gridTemplateRows: 'repeat(2, 9rem)', placeItems: 'center', justifyContent: 'center' }}>
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Example key={side} side={side} arrow pinned label={`Opens on the ${side}`} trigger={<Button>{side}</Button>}>
          <Popover.Description>Opens on the {side}.</Popover.Description>
        </Example>
      ))}
    </Stage>
  ),
};

/**
 * In a right-to-left app (`dir="rtl"` and Base UI's `DirectionProvider`), `inline-start` and
 * `inline-end` follow the reading direction.
 */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Stage style={{ gridTemplateColumns: 'repeat(2, 22rem)', placeItems: 'center', justifyContent: 'center', minBlockSize: '9rem' }}>
          <Example side="inline-start" arrow pinned label="Inline start" trigger={<Button>Start</Button>}>
            <Popover.Description>Inline start</Popover.Description>
          </Example>
          <Example side="inline-end" arrow pinned label="Inline end" trigger={<Button>End</Button>}>
            <Popover.Description>Inline end</Popover.Description>
          </Example>
        </Stage>
      </div>
    </DirectionProvider>
  ),
};
