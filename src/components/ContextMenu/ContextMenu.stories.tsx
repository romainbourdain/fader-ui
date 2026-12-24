import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, use, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { ContextMenu, type ContextMenuPopupProps } from './ContextMenu';

// Glyphs drawn for these stories (original work, see docs/standards/clean-room.md).
const CopyIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
    <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
    <path d="M10.5 3.5v-.5a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" />
  </svg>
);
const ScissorsIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="4.5" cy="4.5" r="2" />
    <circle cx="4.5" cy="11.5" r="2" />
    <path d="M6.25 5.5L13.5 12M6.25 10.5L13.5 4" />
  </svg>
);
const PencilIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.5 2.5l3 3-8 8h-3v-3z" />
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

/** Room for an open menu below the area, and the menu's container. */
function Stage({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative' }}>
        <div style={{ minBlockSize: '20rem', ...style }}>{children}</div>
        <div ref={ref} />
      </div>
    </StageContext>
  );
}

/** The menu, in the stage when there is one; otherwise at the end of <body> (Base UI waits forever for a `null` container). */
function Popup(props: ContextMenuPopupProps) {
  const stage = use(StageContext);
  return <ContextMenu.Popup container={stage ?? undefined} {...props} />;
}

/**
 * The area that opens the menu, drawn for the stories (the trigger draws nothing of its own): an
 * inset glass lane, focusable and named, with its hint written in it.
 */
const lane: CSSProperties = {
  display: 'grid',
  placeItems: 'center',
  boxSizing: 'border-box',
  inlineSize: '22rem',
  blockSize: '7rem',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-field-edge)',
  borderRadius: 'var(--fader-radius-panel)',
  backgroundColor: 'var(--fader-color-glass-inset)',
  color: 'var(--fader-color-text-muted)',
  fontFamily: 'var(--fader-font-family-sans)',
  fontSize: 'var(--fader-font-size-caption)',
};

function Example({ children }: { children: ReactNode }) {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger tabIndex={0} role="group" aria-label="Drums lane" style={lane}>
        Right-click or long-press the drums lane
      </ContextMenu.Trigger>
      {children}
    </ContextMenu.Root>
  );
}

/**
 * Asks for the menu as a right click does, at a fixed point in the area (`x` from its start edge,
 * `y` from its top), so the screenshot is deterministic. Base UI places the menu at that point.
 */
async function openAt(canvasElement: HTMLElement, x = 48, y = 32) {
  const area = canvasElement.querySelector<HTMLElement>('[aria-label="Drums lane"]');
  if (!area) return;
  const rect = area.getBoundingClientRect();
  const rtl = getComputedStyle(area).direction === 'rtl';
  area.dispatchEvent(
    new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2, clientX: rtl ? rect.right - x : rect.left + x, clientY: rect.top + y }),
  );
  const menu = () => canvasElement.querySelector<HTMLElement>('[role="menu"]');
  for (let i = 0; i < 50 && !menu(); i++) await new Promise((resolve) => setTimeout(resolve, 20));
}

/** Highlights the item at `index` with the keyboard, as a user would (Down arrow presses from the first item). */
async function highlight(canvasElement: HTMLElement, index: number) {
  const menu = () => canvasElement.querySelector<HTMLElement>('[role="menu"]');
  for (let i = 0; i <= index; i++) {
    const target = canvasElement.querySelector('[role^="menuitem"][data-highlighted]') ?? menu();
    target?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}

const meta = {
  title: 'Overlays/ContextMenu',
  component: ContextMenu.Root,
} satisfies Meta<typeof ContextMenu.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <Popup>
    <ContextMenu.Item>
      <ScissorsIcon />
      Split at pointer
    </ContextMenu.Item>
    <ContextMenu.Item>
      <CopyIcon />
      Duplicate region
    </ContextMenu.Item>
    <ContextMenu.Item>
      <PencilIcon />
      Rename…
    </ContextMenu.Item>
    <ContextMenu.Separator />
    <ContextMenu.Item variant="destructive">
      <TrashIcon />
      Delete region
    </ContextMenu.Item>
  </Popup>
);

/** Closed: the area is yours to draw; the trigger only adds the behaviour (and a focus ring). */
export const Default: Story = {
  render: () => <Example>{actions}</Example>,
};

/** The area with keyboard focus: the two-tone ring. Shift+F10 or the context-menu key opens the menu from here. */
export const Focused: Story = {
  render: () => <Example>{actions}</Example>,
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[aria-label="Drums lane"]')?.focus();
  },
};

/** Open after a right click: the menu's top start corner sits just below and after the point clicked. */
export const Open: Story = {
  render: () => (
    <Stage>
      <Example>{actions}</Example>
    </Stage>
  ),
  play: ({ canvasElement }) => openAt(canvasElement),
};

/** The keyboard highlight on the second item: a raised plate and the leading marker. */
export const Highlighted: Story = {
  ...Open,
  play: async ({ canvasElement }) => {
    await openAt(canvasElement);
    await highlight(canvasElement, 1);
  },
};

/** A destructive action, highlighted: the danger plate instead of the raised one, with the marker. */
export const DestructiveHighlighted: Story = {
  ...Open,
  play: async ({ canvasElement }) => {
    await openAt(canvasElement);
    await highlight(canvasElement, 3);
  },
};

/** Settings that turn on and off (checks) and a choice of one (dots), under group headings. */
export const CheckboxAndRadioItems: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '25rem' }}>
      <Example>
        <Popup>
          <ContextMenu.Group>
            <ContextMenu.GroupLabel>Lane</ContextMenu.GroupLabel>
            <ContextMenu.CheckboxItem defaultChecked>Show automation</ContextMenu.CheckboxItem>
            <ContextMenu.CheckboxItem>Lock regions</ContextMenu.CheckboxItem>
          </ContextMenu.Group>
          <ContextMenu.Separator />
          <ContextMenu.RadioGroup defaultValue="medium">
            <ContextMenu.GroupLabel>Height</ContextMenu.GroupLabel>
            <ContextMenu.RadioItem value="small">Small</ContextMenu.RadioItem>
            <ContextMenu.RadioItem value="medium">Medium</ContextMenu.RadioItem>
            <ContextMenu.RadioItem value="large">Large</ContextMenu.RadioItem>
          </ContextMenu.RadioGroup>
        </Popup>
      </Example>
    </Stage>
  ),
  play: ({ canvasElement }) => openAt(canvasElement),
};

/** A submenu, open from its trigger: it sits beside it, with its first item level with it. */
export const Submenu: Story = {
  render: () => (
    <Stage>
      <Example>
        <Popup>
          <ContextMenu.Item>
            <CopyIcon />
            Duplicate region
          </ContextMenu.Item>
          <ContextMenu.SubmenuRoot defaultOpen>
            <ContextMenu.SubmenuTrigger>Move to lane</ContextMenu.SubmenuTrigger>
            <Popup>
              <ContextMenu.Item>Bass</ContextMenu.Item>
              <ContextMenu.Item>Keys</ContextMenu.Item>
              <ContextMenu.Item>Vocals</ContextMenu.Item>
            </Popup>
          </ContextMenu.SubmenuRoot>
          <ContextMenu.Item>
            <PencilIcon />
            Rename…
          </ContextMenu.Item>
        </Popup>
      </Example>
    </Stage>
  ),
  play: ({ canvasElement }) => openAt(canvasElement),
};

/**
 * In a right-to-left app (`dir="rtl"` and Base UI's `DirectionProvider`), the menu extends towards
 * the left of the point clicked, the marks and chevron sit on the left, and the submenu opens to the
 * left with its chevron pointing there.
 */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Stage style={{ paddingInlineStart: '10rem' }}>
          <Example>
            <Popup>
              <ContextMenu.CheckboxItem defaultChecked>Show automation</ContextMenu.CheckboxItem>
              <ContextMenu.SubmenuRoot defaultOpen>
                <ContextMenu.SubmenuTrigger>Move to lane</ContextMenu.SubmenuTrigger>
                <Popup>
                  <ContextMenu.Item>Bass</ContextMenu.Item>
                  <ContextMenu.Item>Keys</ContextMenu.Item>
                </Popup>
              </ContextMenu.SubmenuRoot>
              <ContextMenu.Item variant="destructive">Delete region</ContextMenu.Item>
            </Popup>
          </Example>
        </Stage>
      </div>
    </DirectionProvider>
  ),
  play: ({ canvasElement }) => openAt(canvasElement),
};
