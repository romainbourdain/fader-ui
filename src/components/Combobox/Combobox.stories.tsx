import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { createContext, Fragment, use, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Field } from '../Field';
import { Combobox, type ComboboxInputGroupSize, type ComboboxPopupProps, type ComboboxRootProps } from './Combobox';

interface Preset {
  value: string;
  label: string;
}

const presets: Preset[] = [
  { value: 'bass', label: 'Analog bass' },
  { value: 'bell', label: 'Bell pad' },
  { value: 'brass', label: 'Brass stab' },
  { value: 'choir', label: 'Choir' },
  { value: 'epiano', label: 'Electric piano' },
  { value: 'organ', label: 'Organ' },
  { value: 'strings', label: 'Strings' },
];

const byValue = (value: string) => presets.find((preset) => preset.value === value) ?? null;

interface PresetGroup {
  value: string;
  items: Preset[];
}

const grouped: PresetGroup[] = [
  {
    value: 'Keys',
    items: [
      { value: 'epiano', label: 'Electric piano' },
      { value: 'organ', label: 'Organ' },
      { value: 'clav', label: 'Clavinet' },
    ],
  },
  {
    value: 'Pads',
    items: [
      { value: 'bell', label: 'Bell pad' },
      { value: 'choir', label: 'Choir' },
      { value: 'glass', label: 'Glass pad' },
    ],
  },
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

/** Room for an open list below the field, and the list's container. */
function Stage({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <StageContext value={ref}>
      <div style={{ position: 'relative' }}>
        <div style={{ ...column, minBlockSize: '19rem', ...style }}>{children}</div>
        <div ref={ref} />
      </div>
    </StageContext>
  );
}

/** The list's glass, in the stage when there is one; otherwise at the end of <body> (Base UI waits forever for a `null` container). */
function Popup(props: ComboboxPopupProps) {
  const stage = use(StageContext);
  return <Combobox.Popup container={stage ?? undefined} {...props} />;
}

interface ExampleProps extends ComboboxRootProps<unknown> {
  label?: string;
  placeholder?: string;
  size?: ComboboxInputGroupSize;
}

/**
 * A field with its label and the combobox in it (so the root takes the field's states), and, as the
 * combobox's children, the list (the presets by default).
 */
function Example({ label = 'Preset', placeholder = 'Search presets', size = 'md', children, ...root }: ExampleProps) {
  return (
    <Field.Root>
      <Field.Label>{label}</Field.Label>
      <Combobox.Root {...root}>
        <Combobox.InputGroup size={size}>
          <Combobox.Input placeholder={placeholder} />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.InputGroup>
        {children ?? (
          <Popup>
            <Combobox.Empty>No preset matches.</Combobox.Empty>
            <Combobox.List>
              {(preset: Preset) => (
                <Combobox.Item key={preset.value} value={preset}>
                  {preset.label}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Popup>
        )}
      </Combobox.Root>
    </Field.Root>
  );
}

const meta = {
  title: 'Inputs/Combobox',
  component: Combobox.Root,
  decorators: [(Story) => <div style={column}>{Story()}</div>],
} satisfies Meta<typeof Combobox.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Nothing typed or chosen yet: the placeholder in muted text, and only the trigger at the end. */
export const Default: Story = {
  render: () => (
    <Example items={presets} />
  ),
};

/** A chosen item: its label fills the field, and the clear button appears before the trigger. */
export const Filled: Story = {
  render: () => (
    <Example items={presets} defaultValue={byValue('epiano')} />
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} style={column}>
          <Example items={presets} defaultValue={byValue('epiano')} label={`Size ${size}`} size={size} />
        </div>
      ))}
    </div>
  ),
};

/** Open, with the chosen item checked; nothing is highlighted until the pointer or the arrow keys move. */
export const Open: Story = {
  render: () => (
    <Stage>
      <Example items={presets} defaultValue={byValue('choir')} defaultOpen />
    </Stage>
  ),
};

/** Highlights an item from the text box with the Down arrow key, once the list is open. */
async function pressArrowDown({ canvasElement }: { canvasElement: HTMLElement }) {
  const input = canvasElement.querySelector('input');
  for (let i = 0; i < 50 && !canvasElement.querySelector('[role="option"]'); i++) await new Promise((resolve) => setTimeout(resolve, 20));
  input?.focus();
  input?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
}

/** Typing narrows the list to the items whose label contains the text; the Down arrow key highlights the first match. */
export const Filtered: Story = {
  render: () => (
    <Stage>
      <Example items={presets} defaultInputValue="an" defaultOpen />
    </Stage>
  ),
  play: pressArrowDown,
};

/** Nothing matches: `Combobox.Empty` shows its message in the glass. */
export const NoMatch: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '10rem' }}>
      <Example items={presets} defaultInputValue="flute" defaultOpen />
    </Stage>
  ),
};

/** Grouped items: each group has a heading and renders its matches with `Combobox.Collection`; a separator stands between groups. */
export const Groups: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '23rem' }}>
      <Example items={grouped} defaultOpen>
        <Popup>
          <Combobox.Empty>No preset matches.</Combobox.Empty>
          <Combobox.List>
            {(group: PresetGroup, index: number) => (
              <Fragment key={group.value}>
                {index > 0 && <Combobox.Separator />}
                <Combobox.Group items={group.items}>
                  <Combobox.GroupLabel>{group.value}</Combobox.GroupLabel>
                  <Combobox.Collection>
                    {(preset: Preset) => (
                      <Combobox.Item key={preset.value} value={preset}>
                        {preset.label}
                      </Combobox.Item>
                    )}
                  </Combobox.Collection>
                </Combobox.Group>
              </Fragment>
            )}
          </Combobox.List>
        </Popup>
      </Example>
    </Stage>
  ),
};

/** Items that cannot be chosen fade, and the keyboard skips them. */
export const DisabledItems: Story = {
  render: () => (
    <Stage>
      <Example items={presets} defaultValue={byValue('bass')} defaultOpen>
        <Popup>
          <Combobox.List>
            {(preset: Preset) => (
              <Combobox.Item key={preset.value} value={preset} disabled={preset.value === 'brass' || preset.value === 'organ'}>
                {preset.label}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Popup>
      </Example>
    </Stage>
  ),
};

const tracks = Array.from({ length: 24 }, (_, i) => `Track ${i + 1}`);

/** A list taller than the room below the field scrolls inside the glass. */
export const LongList: Story = {
  render: () => (
    <Stage style={{ minBlockSize: '29rem' }}>
      <Example items={tracks} defaultValue="Track 3" defaultOpen label="Track" placeholder="Search tracks">
        {/* Keeps the list's foot inside the screenshot: the room it may take ends 8rem above the viewport's foot. */}
        <Popup collisionPadding={{ bottom: 128 }}>
          <Combobox.List>
            {(track: string) => (
              <Combobox.Item key={track} value={track}>
                {track}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Popup>
      </Example>
    </Stage>
  ),
};

/** In a field: `Field.Label` names the text box, and the field's description is linked to it. */
export const InField: Story = {
  render: () => (
    <Field.Root>
      <Field.Label>Preset</Field.Label>
      <Combobox.Root items={presets} defaultValue={byValue('strings')} name="preset">
        <Combobox.InputGroup>
          <Combobox.Input placeholder="Search presets" />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.InputGroup>
        <Popup>
          <Combobox.List>
            {(preset: Preset) => (
              <Combobox.Item key={preset.value} value={preset}>
                {preset.label}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Popup>
      </Combobox.Root>
      <Field.Description>Loaded on the selected track.</Field.Description>
    </Field.Root>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root invalid>
      <Field.Label>Preset</Field.Label>
      <Combobox.Root items={presets}>
        <Combobox.InputGroup>
          <Combobox.Input placeholder="Search presets" />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.InputGroup>
      </Combobox.Root>
      <Field.Error match>Choose a preset for this track.</Field.Error>
    </Field.Root>
  ),
};

/** A disabled field fades its label and field; it cannot be typed in or opened. */
export const Disabled: Story = {
  render: () => (
    <Field.Root disabled>
      <Field.Label>Preset</Field.Label>
      <Combobox.Root items={presets} defaultValue={byValue('organ')}>
        <Combobox.InputGroup>
          <Combobox.Input />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.InputGroup>
      </Combobox.Root>
    </Field.Root>
  ),
};

/** Read-only: on the surface tint with its edge kept; the text cannot be changed and nothing can be chosen. */
export const ReadOnly: Story = {
  render: () => (
    <Example items={presets} defaultValue={byValue('organ')} readOnly />
  ),
};

/** On a glass surface: the fill is a step away from the glass, with a chosen value and with the placeholder. */
export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Example items={presets} defaultValue={byValue('organ')} />
      <Example items={presets} label="Layer" placeholder="Search presets" />
    </div>
  ),
};

/** The ring goes round the whole field, buttons included, while the text box has focus. */
export const Focused: Story = {
  render: () => (
    <Example items={presets} defaultValue={byValue('epiano')} openOnInputClick={false} />
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector('input')?.focus();
  },
};

/**
 * In a right-to-left app (`dir="rtl"` and Base UI's `DirectionProvider`), the buttons and the check
 * sit on the left, and the highlight marker on the right.
 */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={column}>
        <Stage>
          <Example items={presets} defaultValue={byValue('choir')} defaultOpen />
        </Stage>
      </div>
    </DirectionProvider>
  ),
  // A highlighted item shows the marker's side.
  play: pressArrowDown,
};
