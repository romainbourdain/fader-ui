import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useRef, type CSSProperties, type ReactElement, type ReactNode, type RefObject } from 'react';
import { Button } from '../Button';
import { Kbd } from '../Kbd';
import { Tooltip, type TooltipPositionerProps } from './Tooltip';

// Glyphs drawn for these stories (original work, see docs/standards/clean-room.md).
const LoopIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 11V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3" />
  </svg>
);
const MuteIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4zM17 9l4 6M21 9l-4 6" />
  </svg>
);

// The stories portal their tooltips into the story itself rather than into <body>, so the visual
// tests' axe run (which only checks the story root) also checks the open popup. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

function Stage({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative' }}>
        <div style={{ display: 'grid', placeItems: 'center', minBlockSize: '9rem', ...style }}>{children}</div>
        <div ref={ref} />
      </div>
    </StageContext>
  );
}

interface ExampleProps {
  trigger: ReactElement;
  side?: TooltipPositionerProps['side'];
  arrow?: boolean;
  /**
   * Keep the tooltip open (controlled). Base UI shows one tooltip at a time, so a story with several
   * needs it; with one, the tooltip only starts open and closes as usual.
   */
  pinned?: boolean;
  children: ReactNode;
}

/** One tooltip, open from the start so the screenshot is deterministic. */
function Example({ trigger, side, arrow = false, pinned = false, children }: ExampleProps) {
  const stage = use(StageContext);
  return (
    <Tooltip.Root {...(pinned ? { open: true } : { defaultOpen: true })}>
      <Tooltip.Trigger render={trigger} />
      <Tooltip.Portal container={stage}>
        <Tooltip.Positioner side={side}>
          <Tooltip.Popup>
            {arrow && <Tooltip.Arrow />}
            {children}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

const meta = {
  title: 'Overlays/Tooltip',
  component: Tooltip.Root,
} satisfies Meta<typeof Tooltip.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Stage>
      <Example trigger={<Button aria-label="Loop"><LoopIcon /></Button>}>Loop</Example>
    </Stage>
  ),
};

export const WithArrow: Story = {
  render: () => (
    <Stage>
      <Example arrow trigger={<Button aria-label="Loop"><LoopIcon /></Button>}>Loop</Example>
    </Stage>
  ),
};

/** The arrow on each side. Base UI flips a tooltip to the opposite side when its own side has no room. */
export const Sides: Story = {
  render: () => (
    <Stage style={{ gridTemplateColumns: 'repeat(4, 14rem)', justifyContent: 'center', minBlockSize: '10rem' }}>
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Example key={side} side={side} arrow pinned trigger={<Button>{side}</Button>}>
          Opens on the {side}
        </Example>
      ))}
    </Stage>
  ),
};

/** A keyboard shortcut next to the name, drawn with Kbd. */
export const WithShortcut: Story = {
  render: () => (
    <Stage>
      <Example arrow trigger={<Button aria-label="Mute" aria-keyshortcuts="M"><MuteIcon /></Button>}>
        <span style={{ display: 'inline-flex', gap: 'var(--fader-space-2)', alignItems: 'baseline' }}>
          Mute <Kbd>M</Kbd>
        </span>
      </Example>
    </Stage>
  ),
};

/** Longer text wraps at the tooltip's maximum line length. */
export const LongText: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '11rem', alignItems: 'end' }}>
      <Example arrow trigger={<Button>Freeze track</Button>}>
        Renders the track to audio and turns its plug-ins off to save processing power. Unfreeze to edit it again.
      </Example>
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
        <Stage style={{ gridTemplateColumns: 'repeat(2, 14rem)', justifyContent: 'center' }}>
          <Example side="inline-start" arrow pinned trigger={<Button>Start</Button>}>
            Inline start
          </Example>
          <Example side="inline-end" arrow pinned trigger={<Button>End</Button>}>
            Inline end
          </Example>
        </Stage>
      </div>
    </DirectionProvider>
  ),
};
