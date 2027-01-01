import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { Card } from '../Card';
import { Led } from '../Led';
import { KeyBed, Keycap } from './Keycap';

// Glyphs drawn for these stories (original work, see docs/standards/clean-room.md). A key sizes its glyph.
const Spark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
  </svg>
);
const Wave = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <path d="M2 12h3l2-6 4 12 3-9 2 3h6" />
  </svg>
);
const Dot = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="7" />
  </svg>
);

const spaced = { display: 'flex', gap: 'var(--fader-space-5)', flexWrap: 'wrap', alignItems: 'flex-end' } as const;

/**
 * A key has no recess of its own (visual-language *Housing*): a single key, or keys spaced apart, stand on
 * a module panel, and a bank of keys that touch shares a key bed.
 */
function Panel({ children, tone }: { children: ReactNode; tone?: 'ink' }) {
  return (
    <Card.Root variant="module" {...(tone ? { tone } : {})} style={{ inlineSize: 'fit-content' }}>
      <Card.Body style={{ ...spaced, padding: 'var(--fader-space-3)' }}>{children}</Card.Body>
    </Card.Root>
  );
}

const meta = {
  title: 'Hardware/Keycap',
  component: Keycap,
  args: { children: 'Synth' },
  argTypes: {
    // `neutral` stands for no tone: the default neutral material, cream in both themes.
    tone: {
      control: 'inline-radio',
      options: ['neutral', 'cream', 'ink', 'teal', 'coral', 'orange', 'lilac'],
      mapping: { neutral: undefined },
    },
  },
} satisfies Meta<typeof Keycap>;

export default meta;
type Story = StoryObj<typeof meta>;

const onPanel: Story['decorators'] = [(Story) => <Panel>{Story()}</Panel>];

/** One key on a module panel: the wall with its sheen, the dished and grained face, the light. */
export const Default: Story = { decorators: onPanel };

export const Pressed: Story = { decorators: onPanel, args: { defaultPressed: true, icon: <Spark /> } };

/**
 * Every tone, in a key bed of three columns. A tone sheet, so the four accents sit together on purpose. The
 * ink key on the bed's dark floor is the pairing to look at first: its rim, its wall's sheen and its light
 * set it apart.
 */
export const Tones: Story = {
  render: () => (
    <KeyBed columns={3} role="group" aria-label="Sources">
      <Keycap tone="teal" icon={<Spark />} defaultPressed>
        Synth
      </Keycap>
      <Keycap tone="coral" icon={<Wave />}>
        Bass
      </Keycap>
      <Keycap tone="orange" icon={<Dot />}>
        Record
      </Keycap>
      <Keycap tone="cream" icon={<Wave />}>
        Drums
      </Keycap>
      <Keycap tone="lilac" icon={<Dot />}>
        Voice
      </Keycap>
      <Keycap tone="ink" icon={<Dot />}>
        Lights
      </Keycap>
    </KeyBed>
  ),
};

/** Keys spaced apart stand on the panel, with no bed: on a cream module and on an ink one. */
export const OnModules: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--fader-rack-gutter)', inlineSize: 'fit-content' }}>
      <Panel>
        <Keycap icon={<Wave />}>Drums</Keycap>
        <Keycap tone="ink" icon={<Dot />} defaultPressed>
          Lights
        </Keycap>
        <Keycap tone="orange" icon={<Spark />}>
          Synth
        </Keycap>
      </Panel>
      <Panel tone="ink">
        <Keycap icon={<Wave />}>Drums</Keycap>
        <Keycap tone="ink" icon={<Dot />} defaultPressed>
          Lights
        </Keycap>
        <Keycap tone="lilac" icon={<Spark />}>
          Voice
        </Keycap>
      </Panel>
    </div>
  ),
};

/** Medium (default) and large: the same radius, the same share of wall, a larger glyph and light. */
export const Sizes: Story = {
  decorators: onPanel,
  render: () => (
    <>
      <Keycap icon={<Wave />}>Medium</Keycap>
      <Keycap size="lg" icon={<Wave />}>
        Large
      </Keycap>
      <Keycap size="lg" tone="orange" icon={<Spark />} defaultPressed>
        Latched
      </Keycap>
    </>
  ),
};

export const Disabled: Story = { decorators: onPanel, args: { disabled: true, icon: <Wave /> } };

// Keyboard focus: the two-tone ring goes round the face and the wall.
export const Focused: Story = {
  decorators: onPanel,
  args: { tone: 'orange', icon: <Spark /> },
  play: ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus();
  },
};

// Focused and latched, as after pressing Space: the ring follows the key down while the wall
// stays put, so the gap below the wall is wider than at rest (intended).
export const FocusedLatched: Story = {
  decorators: onPanel,
  args: { tone: 'orange', icon: <Spark />, defaultPressed: true },
  play: ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus();
  },
};

/**
 * A key bed: a bank of large keys that touch, in one shallow dark well, on a module. The bed is concentric
 * with its keys; the latched key sinks into it and its light is on.
 */
export const Bed: Story = {
  render: () => (
    <Card.Root variant="module" style={{ inlineSize: 'fit-content' }}>
      <Card.Header>
        <Card.Title>Sources</Card.Title>
        <Card.Aside>
          <Led lit label="Power: on" />
        </Card.Aside>
      </Card.Header>
      <Card.Body>
        <KeyBed role="group" aria-label="Sources">
          <Keycap size="lg" icon={<Wave />}>
            Drums
          </Keycap>
          <Keycap size="lg" tone="orange" icon={<Spark />} defaultPressed>
            Synth
          </Keycap>
          <Keycap size="lg" tone="lilac" icon={<Dot />}>
            Voice
          </Keycap>
        </KeyBed>
      </Card.Body>
    </Card.Root>
  ),
};

/** The bed reads the same directly on glass: its dark rim and its pale edge line bound it on any surface. */
export const BedOnGlass: Story = {
  render: () => (
    <Card.Root style={{ inlineSize: 'fit-content' }}>
      <Card.Header>
        <Card.Title>Transport</Card.Title>
      </Card.Header>
      <Card.Body>
        <KeyBed role="group" aria-label="Transport">
          <Keycap tone="ink">Play</Keycap>
          <Keycap tone="ink" defaultPressed>
            Loop
          </Keycap>
          <Keycap tone="orange">Record</Keycap>
        </KeyBed>
      </Card.Body>
    </Card.Root>
  ),
};

/**
 * `columns`: a grid of equal cells, each key as wide as its cell. A cell does not grow with its label: a
 * long label wraps on the face, and a word wider than the face breaks, so labels are kept short.
 */
export const BedColumns: Story = {
  render: () => (
    <KeyBed columns={2} role="group" aria-label="Modes">
      <Keycap>Mono</Keycap>
      <Keycap defaultPressed>Stereo</Keycap>
      <Keycap>Side chain</Keycap>
      <Keycap>Multichannel</Keycap>
      <Keycap>Solo</Keycap>
      <Keycap disabled>Off</Keycap>
    </KeyBed>
  ),
};

/**
 * `columns` in a container too narrow for them (here 18rem for three columns): the grid takes as many
 * columns as fit, the keys fill their cells and none sticks out of the bed.
 */
export const BedColumnsNarrow: Story = {
  render: () => (
    <div style={{ inlineSize: '18rem' }}>
      <KeyBed columns={3} role="group" aria-label="Sources">
        <Keycap tone="teal" icon={<Spark />} defaultPressed>
          Synth
        </Keycap>
        <Keycap tone="coral" icon={<Wave />}>
          Bass
        </Keycap>
        <Keycap tone="orange" icon={<Dot />}>
          Record
        </Keycap>
        <Keycap tone="cream" icon={<Wave />}>
          Drums
        </Keycap>
        <Keycap tone="lilac" icon={<Dot />}>
          Voice
        </Keycap>
        <Keycap tone="ink" icon={<Dot />}>
          Lights
        </Keycap>
      </KeyBed>
    </div>
  ),
};

/** Without `columns`, keys that do not fit the width wrap onto a new line of the same bed. */
export const BedWraps: Story = {
  render: () => (
    <div style={{ inlineSize: '18rem' }}>
      <KeyBed role="group" aria-label="Sources">
        <Keycap>Drums</Keycap>
        <Keycap tone="orange">Synth</Keycap>
        <Keycap tone="ink">Lights</Keycap>
      </KeyBed>
    </div>
  ),
};

// The gap in a bed is narrower than the focus ring: the ring is drawn above the neighbouring keys and the bed's edge.
export const BedFocused: Story = {
  render: () => (
    <KeyBed columns={3} role="group" aria-label="Sources">
      <Keycap>Drums</Keycap>
      <Keycap tone="orange">Synth</Keycap>
      <Keycap tone="ink">Lights</Keycap>
      <Keycap tone="ink">Bass</Keycap>
      <Keycap data-focus-me="">Voice</Keycap>
      <Keycap tone="lilac">Pads</Keycap>
    </KeyBed>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[data-focus-me]')?.focus();
  },
};
