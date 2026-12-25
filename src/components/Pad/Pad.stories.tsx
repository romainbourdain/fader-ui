import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, type CardTone } from '../Card';
import { Pad, type PadTone } from './Pad';

const row = { display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' } as const;
const column = { display: 'grid', gap: '1rem' } as const;
// One module per Card tone: a Record, so a new tone fails the typecheck until it is shown here.
const moduleTitles: Record<CardTone, string> = {
  cream: 'Cream',
  ink: 'Ink',
  teal: 'Teal',
  coral: 'Coral',
  orange: 'Orange',
  lilac: 'Lilac',
};
// One pad per light: a Record, so a new tone fails the typecheck until it is shown here.
const toneNames: Record<PadTone, string> = { on: 'Kick', orange: 'Snare', lilac: 'Clap' };
const tones = Object.keys(toneNames) as PadTone[];
const glass = {
  display: 'flex',
  gap: '1.5rem',
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

/** Holds the pads down with a pointer press that is never released, as a finger on the pad would. */
function holdPads(canvasElement: HTMLElement, selector = '[data-hold]') {
  for (const pad of canvasElement.querySelectorAll<HTMLElement>(selector)) {
    pad.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, isPrimary: true }));
  }
}

const meta = {
  title: 'Hardware/Pad',
  component: Pad,
  args: { children: 'Kick' },
} satisfies Meta<typeof Pad>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Momentary (default), at rest: a dark smoked face in its well, with a cream legend. */
export const Default: Story = {};

/** Latching: off sits at rest and dark; on sits halfway down and stays lit, with an ink legend. */
export const Latching: Story = {
  render: () => (
    <div style={row}>
      <Pad mode="latching">Mute</Pad>
      <Pad mode="latching" defaultPressed>
        Loop
      </Pad>
    </div>
  ),
};

/** The three lights, lit (latched on) above and unlit below. Unlit, every tone is the same dark face. */
export const Tones: Story = {
  render: () => (
    <div style={column}>
      <div style={row}>
        {tones.map((tone) => (
          <Pad key={tone} mode="latching" tone={tone} defaultPressed>
            {toneNames[tone]}
          </Pad>
        ))}
      </div>
      <div style={row}>
        {tones.map((tone) => (
          <Pad key={tone} mode="latching" tone={tone}>
            {toneNames[tone]}
          </Pad>
        ))}
      </div>
    </div>
  ),
};

/**
 * Held: the face goes down most of its wall height and lights at once. A momentary pad, a latching pad
 * that is off, and one that is on, pushed further down than its latched position.
 */
export const Held: Story = {
  render: () => (
    <div style={row}>
      <Pad data-hold>Kick</Pad>
      <Pad data-hold mode="latching" tone="orange">
        Mute
      </Pad>
      <Pad mode="latching" tone="lilac" defaultPressed>
        Hold
      </Pad>
      <Pad data-hold mode="latching" tone="lilac" defaultPressed>
        Hold
      </Pad>
    </div>
  ),
  play: ({ canvasElement }) => holdPads(canvasElement),
};

/**
 * Disabled: the pad fades and does not move or light when pressed (both pads here are pressed and
 * held, and stay as they were). A latched pad keeps its light, dimmed.
 */
export const Disabled: Story = {
  render: () => (
    <div style={row}>
      <Pad data-hold disabled>
        Kick
      </Pad>
      <Pad data-hold mode="latching" disabled defaultPressed>
        Loop
      </Pad>
    </div>
  ),
  play: ({ canvasElement }) => holdPads(canvasElement),
};

/** Without a legend, the pad needs an `aria-label`; a longer legend wraps inside the face. */
export const Legends: Story = {
  render: () => (
    <div style={row}>
      <Pad aria-label="Pad 1" />
      <Pad aria-label="Pad 2" mode="latching" defaultPressed />
      <Pad>Mute drums</Pad>
      <Pad mode="latching" tone="orange" defaultPressed>
        Mute drums
      </Pad>
    </div>
  ),
};

/** One size, sized from the surrounding text: the face is four times the font size, and never under 24 px. */
export const FontSize: Story = {
  render: () => (
    <div style={row}>
      <span style={{ fontSize: '0.25rem' }}>
        <Pad aria-label="Tiny" mode="latching" defaultPressed />
      </span>
      <span style={{ fontSize: '0.75rem' }}>
        <Pad>Kick</Pad>
      </span>
      <span style={{ fontSize: '1rem' }}>
        <Pad>Kick</Pad>
      </span>
      <span style={{ fontSize: '1.5rem' }}>
        <Pad mode="latching" defaultPressed>
          Kick
        </Pad>
      </span>
    </div>
  ),
};

/**
 * On every module material: the neutrals (cream, ink) and the four accents (teal, coral, orange,
 * lilac), with each light lit and a pad at rest. The dark rim separates the well from pale and accent
 * panels, the edge line from ink. A light of the module's own hue is held apart by the dark well.
 */
export const OnModules: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
      {(Object.keys(moduleTitles) as CardTone[]).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Header>
            <Card.Title>{moduleTitles[tone]}</Card.Title>
          </Card.Header>
          <Card.Body style={{ ...row, gap: '1rem' }}>
            {tones.map((light) => (
              <Pad key={light} mode="latching" tone={light} defaultPressed>
                {toneNames[light]}
              </Pad>
            ))}
            <Pad>Cue</Pad>
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  ),
};

/** Directly on a glass surface: the well and face are opaque, and the halo stays short. */
export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      {tones.map((light) => (
        <Pad key={light} mode="latching" tone={light} defaultPressed>
          {toneNames[light]}
        </Pad>
      ))}
      <Pad>Cue</Pad>
    </div>
  ),
};

/** Right to left: the legend moves to the bottom-right, the inline start. */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" style={row}>
      <Pad>Kick</Pad>
      <Pad mode="latching" defaultPressed>
        Loop
      </Pad>
    </div>
  ),
};

// Keyboard focus on a latched pad, the common case: the two-tone ring round the well, and the halo
// steps aside so the ring never lies on it.
export const Focused: Story = {
  render: () => (
    <div style={row}>
      <Pad mode="latching" defaultPressed>
        Loop
      </Pad>
    </div>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('button')?.focus();
  },
};
