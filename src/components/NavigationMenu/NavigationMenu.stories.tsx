import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { NavigationMenu, type NavigationMenuPopupProps, type NavigationMenuRootProps } from './NavigationMenu';

// The stories portal the panel into the story itself rather than into <body>, so the visual tests'
// screenshot and axe run (which only cover the story root) include it. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

/** Room for an open panel below the bar, and the panel's container. */
function Stage({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative' }}>
        <div style={{ minBlockSize: '22rem', ...style }}>{children}</div>
        <div ref={ref} />
      </div>
    </StageContext>
  );
}

/** The panel, in the stage when there is one; otherwise at the end of <body> (Base UI waits forever for a `null` container). */
function Popup(props: NavigationMenuPopupProps) {
  const stage = use(StageContext);
  return <NavigationMenu.Popup container={stage ?? undefined} {...props} />;
}

/** Which item starts open, so the screenshot is deterministic. */
type Open = 'instruments' | 'learn' | null;

/** A site's header: two sections with panels, a plain link, and a section that is turned off. */
function Menu({
  open = null,
  current = false,
  ...props
}: Omit<NavigationMenuRootProps, 'defaultValue'> & { open?: Open; current?: boolean }) {
  return (
    <NavigationMenu.Root aria-label="Main" defaultValue={open} {...props}>
      <NavigationMenu.List>
        <NavigationMenu.Item value="instruments">
          <NavigationMenu.Trigger>Instruments</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#keycaps" active={current} description="Raised keys that latch and light up.">
              Keycaps
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#knobs" description="Rotary controls with a pointer and a scale.">
              Knobs
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#faders" description="Linear controls that slide in a groove.">
              Faders
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="learn">
          <NavigationMenu.Trigger>Learn</NavigationMenu.Trigger>
          <NavigationMenu.Content columns={2}>
            <NavigationMenu.Link href="#install" description="Add the package and its stylesheet.">
              Installation
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#theming" description="Light, dark and your own tokens.">
              Theming
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#glass" description="When to use glass and when instruments.">
              Two registers
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#a11y" description="Keyboard, contrast and reduced motion.">
              Accessibility
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#changelog" active={current}>
            Changelog
          </NavigationMenu.Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger disabled>Labs</NavigationMenu.Trigger>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <Popup />
    </NavigationMenu.Root>
  );
}

/** Waits for the open panel, then gives keyboard focus to its link at `index`, as Tab or the arrow keys would. */
async function focusLink(canvasElement: HTMLElement, index: number) {
  const links = () => canvasElement.querySelectorAll<HTMLElement>('[data-columns] a');
  for (let i = 0; i < 50 && links().length === 0; i++) await new Promise((resolve) => setTimeout(resolve, 20));
  links()[index]?.focus();
}

const meta = {
  title: 'Navigation/NavigationMenu',
  component: NavigationMenu.Root,
} satisfies Meta<typeof NavigationMenu.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Closed: the bar with two triggers, a link, and a trigger that is turned off (`disabled`) and fades. */
export const Default: Story = {
  render: () => <Menu />,
};

/** Keyboard focus on the first trigger: the two-tone ring. */
export const FocusedTrigger: Story = {
  render: () => <Menu />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('button')?.focus();
  },
};

/** A panel open: its trigger sits on a raised plate with the chevron turned up; the links have a label and a description. */
export const Open: Story = {
  render: () => (
    <Stage>
      <Menu open="instruments" />
    </Stage>
  ),
};

/** A panel with its links in two columns (`columns={2}`). */
export const TwoColumns: Story = {
  render: () => (
    <Stage>
      <Menu open="learn" />
    </Stage>
  ),
};

/** The current page (`active`): a raised plate with an edge, on the bar and in a panel. */
export const CurrentPage: Story = {
  render: () => (
    <Stage>
      <Menu open="instruments" current />
    </Stage>
  ),
};

/** The keyboard highlight on a link in the panel: a raised plate and a marker at its leading edge; the current page keeps its edge. */
export const Highlighted: Story = {
  render: () => (
    <Stage>
      <Menu open="instruments" current />
    </Stage>
  ),
  play: ({ canvasElement }) => focusLink(canvasElement, 1),
};

/** The current page highlighted: the edge and the marker together. */
export const CurrentHighlighted: Story = {
  render: () => (
    <Stage>
      <Menu open="instruments" current />
    </Stage>
  ),
  play: ({ canvasElement }) => focusLink(canvasElement, 0),
};

/** A vertical menu takes the panel corner; its items line up at the start, the chevrons point to the side, and a panel opens beside its trigger. */
export const Vertical: Story = {
  render: () => (
    <Stage>
      <Menu orientation="vertical" open="instruments" />
    </Stage>
  ),
};

/**
 * In a right-to-left app (`dir="rtl"` and Base UI's `DirectionProvider`), the items run from the right
 * and the panel lines up with its trigger's right edge.
 */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Stage>
          <Menu open="instruments" />
        </Stage>
      </div>
    </DirectionProvider>
  ),
};
