import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Button } from '../Button';
import { DropdownMenu, type DropdownMenuPopupProps } from './DropdownMenu';

// Glyphs drawn for these stories (original work, see docs/standards/clean-room.md).
const ChevronDown = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CopyIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
    <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
    <path d="M10.5 3.5v-.5a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" />
  </svg>
);
const PencilIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.5 2.5l3 3-8 8h-3v-3z" />
  </svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 8h10M9 4.5L12.5 8 9 11.5" />
  </svg>
);
const TrashIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 4.5h11M6.5 4.5V3h3v1.5M4 4.5l.75 9h6.5l.75-9M6.75 7v4M9.25 7v4" />
  </svg>
);

// The stories portal their menus into the story itself rather than into <body>, so the visual
// tests' screenshot and axe run (which only cover the story root) include the open menu. Apps keep the default.
const StageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

/**
 * Room for an open menu below its trigger, and the menu's container.
 *
 * The open menu is modal, as an open Select is: Base UI covers the page with a transparent layer
 * cut out around the trigger, and puts hidden focus guards (`aria-hidden`, `tabindex="0"`) next to
 * the trigger and around the menu. axe reports those guards as a violation when one of its sample
 * points falls in the cut-out, so the top padding keeps the trigger below the upper sample points
 * (12.5 % of the viewport's height), as in Select's stories.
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
function Popup(props: DropdownMenuPopupProps) {
  const stage = use(StageContext);
  return <DropdownMenu.Popup container={stage ?? undefined} {...props} />;
}

/** A menu under a secondary button; open from the start so the screenshot is deterministic. */
function Example({ label = 'Track', open = true, children }: { label?: string; open?: boolean; children: ReactNode }) {
  return (
    <DropdownMenu.Root defaultOpen={open}>
      <DropdownMenu.Trigger render={<Button />}>
        {label}
        <ChevronDown />
      </DropdownMenu.Trigger>
      {children}
    </DropdownMenu.Root>
  );
}

/** Highlights the item at `index` with the keyboard, as a user would (Down arrow presses from the first item). */
async function highlight(canvasElement: HTMLElement, index: number) {
  const menu = () => canvasElement.querySelector<HTMLElement>('[role="menu"]');
  for (let i = 0; i < 50 && !menu(); i++) await new Promise((resolve) => setTimeout(resolve, 20));
  for (let i = 0; i <= index; i++) {
    const target = canvasElement.querySelector('[role^="menuitem"][data-highlighted]') ?? menu();
    target?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}

const meta = {
  title: 'Overlays/DropdownMenu',
  component: DropdownMenu.Root,
} satisfies Meta<typeof DropdownMenu.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <Popup>
    <DropdownMenu.Item>
      <CopyIcon />
      Duplicate
    </DropdownMenu.Item>
    <DropdownMenu.Item>
      <PencilIcon />
      Rename…
    </DropdownMenu.Item>
    <DropdownMenu.Item>
      <ArrowIcon />
      Move to new bus
    </DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item variant="destructive">
      <TrashIcon />
      Delete track
    </DropdownMenu.Item>
  </Popup>
);

/** Closed: the trigger is the button you render through `DropdownMenu.Trigger`. */
export const Default: Story = {
  render: () => <Example open={false}>{actions}</Example>,
};

/** Open, with nothing highlighted yet, as after a pointer press. */
export const Open: Story = {
  render: () => (
    <Stage>
      <Example>{actions}</Example>
    </Stage>
  ),
};

/** The keyboard highlight on the second item: a raised plate and the leading marker. */
export const Highlighted: Story = {
  render: () => (
    <Stage>
      <Example>{actions}</Example>
    </Stage>
  ),
  play: ({ canvasElement }) => highlight(canvasElement, 1),
};

/** A destructive action, highlighted: the danger plate instead of the raised one, with the marker. */
export const DestructiveHighlighted: Story = {
  render: () => (
    <Stage>
      <Example>{actions}</Example>
    </Stage>
  ),
  play: ({ canvasElement }) => highlight(canvasElement, 3),
};

/** Settings that turn on and off (checks) and a choice of one (dots), under group headings. */
export const CheckboxAndRadioItems: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '25rem' }}>
      <Example label="View">
        <Popup>
          <DropdownMenu.Group>
            <DropdownMenu.GroupLabel>Show</DropdownMenu.GroupLabel>
            <DropdownMenu.CheckboxItem defaultChecked>Meters</DropdownMenu.CheckboxItem>
            <DropdownMenu.CheckboxItem>Waveforms</DropdownMenu.CheckboxItem>
            <DropdownMenu.CheckboxItem defaultChecked>Grid</DropdownMenu.CheckboxItem>
          </DropdownMenu.Group>
          <DropdownMenu.Separator />
          <DropdownMenu.RadioGroup defaultValue="bars">
            <DropdownMenu.GroupLabel>Time ruler</DropdownMenu.GroupLabel>
            <DropdownMenu.RadioItem value="bars">Bars and beats</DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value="seconds">Minutes and seconds</DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value="samples">Samples</DropdownMenu.RadioItem>
          </DropdownMenu.RadioGroup>
        </Popup>
      </Example>
    </Stage>
  ),
};

/** The highlight on a checked item: the plate and marker, and the check stays. */
export const CheckedHighlighted: Story = {
  ...CheckboxAndRadioItems,
  play: ({ canvasElement }) => highlight(canvasElement, 0),
};

/**
 * Items that cannot be chosen fade. The keyboard still reaches them, as Base UI's menu does, so the
 * highlight here is on a disabled item: the plate and marker fade with it.
 */
export const DisabledItems: Story = {
  render: () => (
    <Stage>
      <Example label="Edit">
        <Popup>
          <DropdownMenu.Item>Cut</DropdownMenu.Item>
          <DropdownMenu.Item>Copy</DropdownMenu.Item>
          <DropdownMenu.Item disabled>Paste</DropdownMenu.Item>
          <DropdownMenu.CheckboxItem disabled defaultChecked>
            Snap to grid
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.Separator />
          <DropdownMenu.Item variant="destructive" disabled>
            Delete
          </DropdownMenu.Item>
        </Popup>
      </Example>
    </Stage>
  ),
  play: ({ canvasElement }) => highlight(canvasElement, 2),
};

/** A submenu, open from its highlighted trigger: it sits beside it, with its first item level with it. */
export const Submenu: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '18rem' }}>
      <Example>
        <Popup>
          <DropdownMenu.Item>
            <CopyIcon />
            Duplicate
          </DropdownMenu.Item>
          <DropdownMenu.SubmenuRoot defaultOpen>
            <DropdownMenu.SubmenuTrigger>
              <ArrowIcon />
              Send to
            </DropdownMenu.SubmenuTrigger>
            <Popup>
              <DropdownMenu.Item>Bus A</DropdownMenu.Item>
              <DropdownMenu.Item>Bus B</DropdownMenu.Item>
              <DropdownMenu.Item>Main out 1–2</DropdownMenu.Item>
            </Popup>
          </DropdownMenu.SubmenuRoot>
          <DropdownMenu.Item>
            <PencilIcon />
            Rename…
          </DropdownMenu.Item>
        </Popup>
      </Example>
    </Stage>
  ),
};

/**
 * The highlight moved into the submenu (the Right arrow key): its trigger keeps the plate, without
 * the marker, so the path stays visible.
 */
export const SubmenuHighlighted: Story = {
  ...Submenu,
  play: async ({ canvasElement }) => {
    await highlight(canvasElement, 1);
    canvasElement.querySelector('[role="menuitem"][data-highlighted]')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  },
};

/** A menu taller than the room below its trigger scrolls inside the glass. */
export const LongMenu: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '26rem' }}>
      <Example label="Insert">
        {/* Keeps the menu's foot inside the screenshot: the room it may take ends 8rem above the viewport's foot. */}
        <Popup collisionPadding={{ bottom: 128 }}>
          {Array.from({ length: 24 }, (_, i) => `Plug-in slot ${i + 1}`).map((slot) => (
            <DropdownMenu.Item key={slot}>{slot}</DropdownMenu.Item>
          ))}
        </Popup>
      </Example>
    </Stage>
  ),
};

/**
 * In a right-to-left app (`dir="rtl"` and Base UI's `DirectionProvider`), the menu lines up with the
 * trigger's right edge, the marks and chevron sit on the left, the marker on the right, and the
 * submenu opens to the left with its chevron pointing there.
 */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Stage style={{ minBlockSize: '18rem', paddingInlineStart: '14rem' }}>
          <Example label="Track">
            <Popup>
              <DropdownMenu.CheckboxItem defaultChecked>Mute</DropdownMenu.CheckboxItem>
              <DropdownMenu.SubmenuRoot defaultOpen>
                <DropdownMenu.SubmenuTrigger>Send to</DropdownMenu.SubmenuTrigger>
                <Popup>
                  <DropdownMenu.Item>Bus A</DropdownMenu.Item>
                  <DropdownMenu.Item>Bus B</DropdownMenu.Item>
                </Popup>
              </DropdownMenu.SubmenuRoot>
              <DropdownMenu.Item variant="destructive">Delete track</DropdownMenu.Item>
            </Popup>
          </Example>
        </Stage>
      </div>
    </DirectionProvider>
  ),
};
