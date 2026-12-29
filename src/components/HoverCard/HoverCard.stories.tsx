import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Avatar } from '../Avatar';
import { HoverCard, type HoverCardPositionerProps } from './HoverCard';

/*
 * Our own portrait, drawn for these stories as inline SVG (no file, no network): a head and shoulders
 * on a two-tone ground. An inline data URL loads without a request, so the stories are deterministic.
 */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
    '<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7c6a1"/><stop offset="1" stop-color="#c98d5a"/></linearGradient>' +
    '<rect width="64" height="64" fill="url(#g)"/>' +
    '<path d="M10 64c2-13 11-19 22-19s20 6 22 19z" fill="#2f5d58"/>' +
    '<rect x="27" y="36" width="10" height="10" rx="4" fill="#f1d2b6"/>' +
    '<circle cx="32" cy="27" r="12" fill="#f1d2b6"/>' +
    '<path d="M19.5 27c-1-10 5-16 12.5-16s13.5 6 12.5 16c-2-5-6-8-12.5-8s-10.5 3-12.5 8z" fill="#3a2a22"/>' +
    '</svg>',
)}`;

const prose: CSSProperties = {
  margin: 0,
  maxInlineSize: '28rem',
  color: 'var(--fader-color-text)',
  fontFamily: 'var(--fader-font-family-sans)',
  fontSize: 'var(--fader-font-size-body)',
  lineHeight: 1.5,
};
const muted: CSSProperties = { margin: 0, color: 'var(--fader-color-text-muted)', fontSize: 'var(--fader-font-size-caption)' };

// The stories portal their cards into the story itself rather than into <body>, so the visual tests'
// axe run (which only checks the story root) also checks the open card. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

function Stage({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative' }}>
        <div style={{ display: 'grid', placeItems: 'start center', minBlockSize: '16rem', ...style }}>{children}</div>
        <div ref={ref} />
      </div>
    </StageContext>
  );
}

interface ExampleProps {
  label: ReactNode;
  side?: HoverCardPositionerProps['side'];
  arrow?: boolean;
  /** Open from the start (controlled, so a hover or focus in the test page cannot close it). */
  open?: boolean;
  /** Give the link keyboard focus once mounted, to show its focus ring. */
  focus?: boolean;
  children: ReactNode;
}

/** One link and its card, open from the start so the screenshot is deterministic. */
function Example({ label, side, arrow = false, open = true, focus = false, children }: ExampleProps) {
  const stage = use(StageContext);
  const trigger = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (focus) trigger.current?.focus();
  }, [focus]);
  return (
    <HoverCard.Root open={open}>
      <HoverCard.Trigger ref={trigger} href="#">
        {label}
      </HoverCard.Trigger>
      <HoverCard.Portal container={stage}>
        <HoverCard.Positioner side={side}>
          <HoverCard.Popup>
            {arrow && <HoverCard.Arrow />}
            {children}
          </HoverCard.Popup>
        </HoverCard.Positioner>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}

/** A person's preview: their picture beside their name, a short bio and a line of figures. */
function Profile() {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--fader-space-3)' }}>
        <Avatar.Root size="lg">
          {/* The name is written beside the picture, so the image's alt is empty and it is not read twice. */}
          <Avatar.Image src={portrait} alt="" />
          <Avatar.Fallback aria-hidden="true">AL</Avatar.Fallback>
        </Avatar.Root>
        <div>
          <p style={{ margin: 0, fontWeight: 'var(--fader-font-weight-title-glass)' }}>Ada Lindqvist</p>
          <p style={muted}>@ada · Stockholm</p>
        </div>
      </div>
      <p style={{ margin: 0 }}>Mix engineer. Records strings in small rooms and keeps the noise of the bows in.</p>
      <p style={muted}>48 sessions · 312 followers</p>
    </>
  );
}

const meta = {
  title: 'Overlays/HoverCard',
  component: HoverCard.Root,
} satisfies Meta<typeof HoverCard.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A link in running text and its card, open: the link's underline thickens while its card shows. In
 * an app the card opens after the pointer rests on the link for 600 ms, or after the link has had
 * keyboard focus as long.
 */
export const Default: Story = {
  render: () => (
    <Stage>
      <p style={prose}>
        The strings were tracked by <Example label="Ada Lindqvist"><Profile /></Example> in a single afternoon.
      </p>
    </Stage>
  ),
};

/** The same card with an arrow that points at the link it previews. */
export const WithArrow: Story = {
  render: () => (
    <Stage>
      <p style={prose}>
        The strings were tracked by{' '}
        <Example arrow label="Ada Lindqvist">
          <Profile />
        </Example>{' '}
        in a single afternoon.
      </p>
    </Stage>
  ),
};

/** Links at rest, their cards closed: the colour of the text around them and a thin underline. */
export const Links: Story = {
  render: () => (
    <Stage style={{ minBlockSize: 0 }}>
      <p style={prose}>
        Mixed by{' '}
        <Example open={false} label="Ada Lindqvist">
          <Profile />
        </Example>
        , mastered by{' '}
        <Example open={false} label="Theo Marsh">
          <p style={{ margin: 0 }}>Theo Marsh</p>
        </Example>
        .
      </p>
    </Stage>
  ),
};

/**
 * The link has keyboard focus: the two-tone focus ring goes round it, and its card shows. The card
 * itself never takes focus, and the keyboard cannot reach what is inside it.
 */
export const Focused: Story = {
  render: () => (
    <Stage>
      <p style={prose}>
        The strings were tracked by{' '}
        <Example focus label="Ada Lindqvist">
          <Profile />
        </Example>{' '}
        in a single afternoon.
      </p>
    </Stage>
  ),
};

/** The arrow on each side. Base UI flips a card to the opposite side when its own side has no room. */
export const Sides: Story = {
  render: () => (
    <Stage style={{ gridTemplateColumns: 'repeat(2, 22rem)', gridTemplateRows: 'repeat(2, 9rem)', placeItems: 'center', justifyContent: 'center' }}>
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <p key={side} style={{ ...prose, margin: 0 }}>
          <Example side={side} arrow label={side}>
            <p style={{ margin: 0 }}>Opens on the {side}.</p>
          </Example>
        </p>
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
          <p style={prose}>
            <Example side="inline-start" arrow label="Start">
              <p style={{ margin: 0 }}>Inline start</p>
            </Example>
          </p>
          <p style={prose}>
            <Example side="inline-end" arrow label="End">
              <p style={{ margin: 0 }}>Inline end</p>
            </Example>
          </p>
        </Stage>
      </div>
    </DirectionProvider>
  ),
};
