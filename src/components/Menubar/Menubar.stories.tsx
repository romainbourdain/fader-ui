import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Menubar, type MenubarPopupProps, type MenubarRootProps } from './Menubar';

// The stories portal their menus into the story itself rather than into <body>, so the visual
// tests' screenshot and axe run (which only cover the story root) include the open menu. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

/**
 * Room for an open menu below the bar, and the menus' container.
 *
 * An open menu is modal, as in DropdownMenu's stories: Base UI covers the page with a transparent
 * layer cut out around the bar, and puts hidden focus guards next to it. axe reports those guards when
 * one of its sample points falls in the cut-out, so the top padding keeps the bar below the upper
 * sample points (12.5 % of the viewport's height).
 */
function Stage({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative' }}>
        <div style={{ minBlockSize: '20rem', paddingBlockStart: '4rem', ...style }}>{children}</div>
        <div ref={ref} />
      </div>
    </StageContext>
  );
}

/** The menu, in the stage when there is one; otherwise at the end of <body> (Base UI waits forever for a `null` container). */
function Popup(props: MenubarPopupProps) {
  const stage = use(StageContext);
  return <Menubar.Popup container={stage ?? undefined} {...props} />;
}

/** Which menu starts open, so the screenshot is deterministic. */
type Open = 'file' | 'edit' | 'view' | 'none';

/** An editor's bar: File, Edit, View, and a Help menu that is turned off. */
function Bar({ open = 'none', submenu = false, ...props }: MenubarRootProps & { open?: Open; submenu?: boolean }) {
  return (
    <Menubar.Root aria-label="Session" {...props}>
      <Menubar.Menu defaultOpen={open === 'file'}>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Popup>
          <Menubar.Item>New session</Menubar.Item>
          <Menubar.Item>Open session</Menubar.Item>
          <Menubar.SubmenuRoot defaultOpen={submenu}>
            <Menubar.SubmenuTrigger>Export</Menubar.SubmenuTrigger>
            <Popup>
              <Menubar.Item>Stereo mix</Menubar.Item>
              <Menubar.Item>Stems</Menubar.Item>
              <Menubar.Item>MIDI file</Menubar.Item>
            </Popup>
          </Menubar.SubmenuRoot>
          <Menubar.Separator />
          <Menubar.Item variant="destructive">Close session</Menubar.Item>
        </Popup>
      </Menubar.Menu>
      <Menubar.Menu defaultOpen={open === 'edit'}>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Popup>
          <Menubar.Item>Undo</Menubar.Item>
          <Menubar.Item disabled>Redo</Menubar.Item>
          <Menubar.Separator />
          <Menubar.Item>Cut</Menubar.Item>
          <Menubar.Item>Copy</Menubar.Item>
          <Menubar.Item>Paste</Menubar.Item>
        </Popup>
      </Menubar.Menu>
      <Menubar.Menu defaultOpen={open === 'view'}>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Popup>
          <Menubar.Group>
            <Menubar.GroupLabel>Show</Menubar.GroupLabel>
            <Menubar.CheckboxItem defaultChecked>Meters</Menubar.CheckboxItem>
            <Menubar.CheckboxItem>Waveforms</Menubar.CheckboxItem>
          </Menubar.Group>
          <Menubar.Separator />
          <Menubar.RadioGroup defaultValue="bars">
            <Menubar.GroupLabel>Time ruler</Menubar.GroupLabel>
            <Menubar.RadioItem value="bars">Bars and beats</Menubar.RadioItem>
            <Menubar.RadioItem value="seconds">Minutes and seconds</Menubar.RadioItem>
          </Menubar.RadioGroup>
        </Popup>
      </Menubar.Menu>
      <Menubar.Menu disabled>
        <Menubar.Trigger>Help</Menubar.Trigger>
      </Menubar.Menu>
    </Menubar.Root>
  );
}

/** Highlights the item at `index` of the open menu with the keyboard, as a user would (Down arrow presses from the first item). */
async function highlight(canvasElement: HTMLElement, index: number) {
  const menu = () => canvasElement.querySelector<HTMLElement>('[role="menu"]');
  for (let i = 0; i < 50 && !menu(); i++) await new Promise((resolve) => setTimeout(resolve, 20));
  for (let i = 0; i <= index; i++) {
    const target = menu()?.querySelector('[role^="menuitem"][data-highlighted]') ?? menu();
    target?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}

const meta = {
  title: 'Navigation/Menubar',
  component: Menubar.Root,
} satisfies Meta<typeof Menubar.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Closed: the bar and its triggers; Help is turned off (`disabled` on its `Menubar.Menu`) and fades. */
export const Default: Story = {
  render: () => <Bar />,
};

/** Keyboard focus on the first trigger: the two-tone ring. */
export const FocusedTrigger: Story = {
  render: () => <Bar />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
  },
};

/** A menu open, with nothing highlighted yet, as after a pointer press: its trigger takes the raised plate and edge. */
export const Open: Story = {
  render: () => (
    <Stage>
      <Bar open="file" />
    </Stage>
  ),
};

/** The keyboard highlight on an item of the open menu: the item's plate and leading marker. */
export const Highlighted: Story = {
  render: () => (
    <Stage>
      <Bar open="edit" />
    </Stage>
  ),
  play: ({ canvasElement }) => highlight(canvasElement, 2),
};

/** Settings that turn on and off (checks) and a choice of one (dots), under group headings. */
export const CheckboxAndRadioItems: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '22rem' }}>
      <Bar open="view" />
    </Stage>
  ),
};

/** A submenu open beside the item that opened it, which keeps its plate. */
export const Submenu: Story = {
  render: () => (
    <Stage>
      <Bar open="file" submenu />
    </Stage>
  ),
};

/** A vertical bar takes the panel corner; its triggers line up at the start, and a menu opens beside its trigger. */
export const Vertical: Story = {
  render: () => (
    <Stage>
      <Bar orientation="vertical" open="edit" />
    </Stage>
  ),
};

/**
 * In a right-to-left app (`dir="rtl"` and Base UI's `DirectionProvider`), the triggers run from the
 * right, the menu lines up with its trigger's right edge, and the submenu opens to the left.
 */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Stage style={{ paddingInlineStart: '8rem' }}>
          <Bar open="file" submenu />
        </Stage>
      </div>
    </DirectionProvider>
  ),
};
