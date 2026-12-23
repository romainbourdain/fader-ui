import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Button } from '../Button';
import { Card } from '../Card';
import { Toast, type ToastPlacement } from './Toast';

type Seed = Parameters<ReturnType<typeof Toast.useManager>['add']>[0];

// The stories portal their viewport into the story itself rather than into <body>, so the visual
// tests' axe run (which only checks the story root) also checks the toasts, and the screenshot (of
// the story root) shows them. The stage has layout containment, which makes it the box the fixed
// viewport is placed in: a small stand-in for the screen. It clips what crosses its edge (the toasts'
// shadow), which otherwise rendered one row differently from run to run. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

function Stage({ children, blockSize = '18rem', style }: { children: ReactNode; blockSize?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative', contain: 'layout', blockSize, overflow: 'clip', ...style }}>
        {/* The page behind the toasts, so the glass has something to frost. */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', padding: '1rem' }}>
          {['Drums', 'Bass', 'Keys'].map((name) => (
            <Card.Root key={name}>
              <Card.Header>
                <Card.Title>{name}</Card.Title>
                <Card.Description>Stereo, 48 kHz</Card.Description>
              </Card.Header>
              <Card.Body>Four takes recorded, one comped.</Card.Body>
            </Card.Root>
          ))}
        </div>
        {children}
        <div ref={ref} />
      </div>
    </StageContext>
  );
}

/** The app's list of toasts: one `Toast.Root` per toast the manager holds, with every part. */
function Toasts({ focusFront = false }: { focusFront?: boolean }) {
  const { toasts } = Toast.useManager();
  const front = useRef<HTMLDivElement>(null);
  const count = toasts.length;
  // Focus the front toast as the keyboard would (F6, then Tab), which spreads the stack out.
  useEffect(() => {
    if (focusFront && count > 0) front.current?.focus({ focusVisible: true } as FocusOptions);
  }, [focusFront, count]);
  return toasts.map((toast, index) => (
    <Toast.Root key={toast.id} toast={toast} ref={index === 0 ? front : undefined}>
      <Toast.Title />
      <Toast.Description />
      <Toast.Action />
      <Toast.Close />
    </Toast.Root>
  ));
}

/**
 * Adds the story's toasts once, oldest first, before the first paint. They never time out (the
 * screenshot must not race a timer) and have fixed ids, so adding them again updates them in place.
 */
function Seeds({ toasts }: { toasts: Seed[] }) {
  const { add } = Toast.useManager();
  useLayoutEffect(() => {
    toasts.forEach((toast, index) => add({ id: `seed-${index}`, timeout: 0, ...toast }));
  }, [add, toasts]);
  return null;
}

interface ExampleProps {
  toasts: Seed[];
  placement?: ToastPlacement;
  focusFront?: boolean;
}

/** A provider with its viewport in the stage, holding the given toasts. */
function Example({ toasts, placement = 'bottom-end', focusFront = false }: ExampleProps) {
  const stage = use(StageContext);
  return (
    <Toast.Provider>
      <Seeds toasts={toasts} />
      <Toast.Portal container={stage}>
        <Toast.Viewport placement={placement}>
          <Toasts focusFront={focusFront} />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

const saved: Seed = { type: 'success', title: 'Bounce finished', description: 'Mix 3 is saved to the session folder.' };
const clipping: Seed = { type: 'warning', title: 'Input 2 is clipping', description: 'Lower the gain on channel 2 before the next take.' };
const exportFailed: Seed = {
  type: 'danger',
  title: 'Export failed',
  description: 'The session folder could not be written.',
  actionProps: { children: 'Try again' },
};

const meta = {
  title: 'Feedback/Toast',
  component: Toast.Provider,
} satisfies Meta<typeof Toast.Provider>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A neutral note at the bottom-end corner: the icon on raised glass, a title, a description and the close button. */
export const Default: Story = {
  render: () => (
    <Stage>
      <Example toasts={[{ title: 'Projects now save every minute', description: 'Older versions are kept for a week.' }]} />
    </Stage>
  ),
};

/**
 * Every tone, each in its own corner: the toast's `type` picks the plate and the icon. Each icon
 * has its own shape and a spoken status name, and each title says its status in words.
 */
export const Tones: Story = {
  render: () => (
    <Stage blockSize="16rem">
      <Example placement="top-start" toasts={[{ title: 'Note: the metronome follows the session tempo' }]} />
      <Example placement="top-end" toasts={[saved]} />
      <Example placement="bottom-start" toasts={[clipping]} />
      <Example placement="bottom-end" toasts={[{ ...exportFailed, actionProps: undefined }]} />
    </Stage>
  ),
};

/** An action under the text, a small fader-ui Button whose label comes from the toast's `actionProps`. */
export const WithAction: Story = {
  render: () => (
    <Stage>
      <Example toasts={[exportFailed]} />
    </Stage>
  ),
};

/**
 * Three toasts, collapsed: the newest in front, the older ones behind it, each a step narrower with
 * a strip of its edge showing. Their content stays hidden until the stack spreads out.
 */
export const Stack: Story = {
  render: () => (
    <Stage>
      <Example toasts={[saved, clipping, exportFailed]} />
    </Stage>
  ),
};

/**
 * The same stack with keyboard focus on the front toast (F6, then Tab): the stack spreads out, each
 * toast at its own height a gap apart, the timers stop, and the focused toast draws the ring. The
 * pointer over the stack does the same.
 */
export const Expanded: Story = {
  render: () => (
    <Stage blockSize="26rem">
      <Example toasts={[saved, clipping, exportFailed]} focusFront />
    </Stage>
  ),
};

/**
 * The six placements. A stack at the top hangs from the top edge and grows downwards. The stage
 * sets `--fader-toast-inline-size` narrower, so that three stacks fit side by side.
 */
export const Placements: Story = {
  render: () => (
    <Stage blockSize="20rem" style={{ '--fader-toast-inline-size': '18rem' } as CSSProperties}>
      {(['top-start', 'top-center', 'top-end', 'bottom-start', 'bottom-center', 'bottom-end'] as const).map((placement) => (
        <Example key={placement} placement={placement} toasts={[{ title: 'An older toast' }, { title: placement, description: 'An older toast is behind this one.' }]} />
      ))}
    </Stage>
  ),
};

/**
 * Right to left: under a right-to-left `DirectionProvider`, the viewport reads right to left even
 * though the page around it does not: the `bottom-end` stack sits at the left, the icon at the
 * right of the text and the close button at the left. The English sentences are isolated with
 * `<bdi>` so their punctuation stays at their end.
 */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <Stage>
        <Example toasts={[{ ...clipping, title: <bdi>Input 2 is clipping</bdi>, description: <bdi>Lower the gain on channel 2 before the next take.</bdi> }]} />
      </Stage>
    </DirectionProvider>
  ),
};

function Launcher() {
  const { add, close } = Toast.useManager();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', padding: '1rem' }}>
      <Button onClick={() => add({ type: 'success', title: 'Bounce finished', description: 'Mix 3 is saved to the session folder.' })}>Bounce</Button>
      <Button onClick={() => add({ type: 'warning', title: 'Input 2 is clipping', description: 'Lower the gain before the next take.', timeout: 8000 })}>
        Clip
      </Button>
      <Button
        onClick={() => {
          const id = add({
            type: 'danger',
            title: 'Export failed',
            description: 'The session folder could not be written.',
            timeout: 0,
            actionProps: { children: 'Try again', onClick: () => close(id) },
          });
        }}
      >
        Fail an export
      </Button>
      <Button variant="ghost" onClick={() => close()}>
        Close all
      </Button>
    </div>
  );
}

/**
 * Try it: each button adds a toast. They leave after 5 s (the clip warning after 8 s; the failed
 * export stays until closed). Hover or focus the stack to spread it out and stop the timers; swipe a
 * toast down or to the right to dismiss it, or press Escape while it has focus. The screenshot shows
 * the buttons only.
 */
export const Interactive: Story = {
  render: function Render() {
    const stage = use(StageContext);
    return (
      <Toast.Provider>
        <Launcher />
        <Toast.Portal container={stage}>
          <Toast.Viewport>
            <Toasts />
          </Toast.Viewport>
        </Toast.Portal>
      </Toast.Provider>
    );
  },
  decorators: [(Story) => <Stage blockSize="26rem">{Story()}</Stage>],
};
