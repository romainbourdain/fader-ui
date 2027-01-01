import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Input } from '../Input';
import { Keycap } from '../Keycap';
import { Label } from '../Label';
import { Led } from '../Led';
import { Slider } from '../Slider';
import { Card } from './Card';
import type { CardTone } from './Card';

// Glyphs drawn for these stories (original work, see docs/standards/clean-room.md).
const More = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="19" cy="12" r="2" />
  </svg>
);

const text = { margin: 0 } as const;
const column = { display: 'flex', flexDirection: 'column', gap: 'var(--fader-space-2)' } as const;
const row = { display: 'flex', gap: 'var(--fader-space-3)', alignItems: 'center', flexWrap: 'wrap' } as const;
const grid = (columns: number, gap = 'var(--fader-gutter)') =>
  ({ display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap }) as const;

const meta = {
  title: 'Display/Card',
  component: Card.Root,
  // Single cards in a column of 24rem; grids set their own width.
  decorators: [(Story, { parameters }) => <div style={{ inlineSize: (parameters['width'] as string | undefined) ?? '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof Card.Root>;

export default meta;
// The props are a union on `variant` (a flat card takes an accent only), which `StoryObj<typeof meta>` reads
// as a required `args`; every story here renders its own cards, so the story type is taken from the component.
type Story = StoryObj<typeof Card.Root>;

/** Glass, the default: a title, a description, the content and a footer with actions. */
export const Default: Story = {
  render: () => (
    <Card.Root>
      <Card.Header>
        <Card.Title>Session</Card.Title>
        <Card.Description>Saved 4 minutes ago.</Card.Description>
      </Card.Header>
      <Card.Body>
        <p style={text}>Eight tracks, 124 BPM. The last take is still being bounced to disk.</p>
      </Card.Body>
      <Card.Footer>
        <Button size="sm" variant="ghost">
          Discard
        </Button>
        <Button size="sm" variant="primary">
          Open
        </Button>
      </Card.Footer>
    </Card.Root>
  ),
};

/** The aside on glass: a status badge, or a single action, centred on the title's first line. */
export const WithAside: Story = {
  render: () => (
    <div style={column}>
      <Card.Root>
        <Card.Header>
          <Card.Title>Export</Card.Title>
          <Card.Description>Stems and a stereo mix.</Card.Description>
          <Card.Aside>
            <Badge tone="success">Ready</Badge>
          </Card.Aside>
        </Card.Header>
        <Card.Body>
          <p style={text}>Twelve files, 48 kHz, 24-bit.</p>
        </Card.Body>
      </Card.Root>
      <Card.Root>
        <Card.Header>
          <Card.Title>Input routing for the main bus and both monitor sends</Card.Title>
          <Card.Aside>
            <Button size="sm" variant="ghost" aria-label="More actions">
              <More />
            </Button>
          </Card.Aside>
        </Card.Header>
        <Card.Body>
          <p style={text}>The title wraps; the action stays on its first line.</p>
        </Card.Body>
        <Card.Footer>Last changed on 2 March</Card.Footer>
      </Card.Root>
    </div>
  ),
};

/** Glass in glass: the inner card is a step lighter, at the inner radius; the field inside keeps its edge. */
export const Nested: Story = {
  render: () => (
    <Card.Root>
      <Card.Header>
        <Card.Title>Project settings</Card.Title>
        <Card.Description>Applied to every new session.</Card.Description>
      </Card.Header>
      <Card.Body style={column}>
        <Card.Root>
          <Card.Header>
            <Card.Title render={<h4 />}>Name</Card.Title>
          </Card.Header>
          <Card.Body style={column}>
            <Label htmlFor="card-project-name">Project name</Label>
            <Input id="card-project-name" defaultValue="Night drive" />
          </Card.Body>
        </Card.Root>
      </Card.Body>
      <Card.Footer>
        <Button size="sm" variant="primary">
          Save
        </Button>
      </Card.Footer>
    </Card.Root>
  ),
};

/**
 * Module: an opaque panel in the default neutral material (cream in both themes): a slab with a lit top
 * edge, a grained face and a lower lip in the wall shade, with a status aside and a name in the footer.
 */
export const Module: Story = {
  render: () => (
    <Card.Root variant="module">
      <Card.Header>
        <Card.Title>Sequencer</Card.Title>
        <Card.Aside>
          <Led lit tone="success" label="Clock: running" />
        </Card.Aside>
      </Card.Header>
      <Card.Body style={row}>
        <Keycap defaultPressed>Run</Keycap>
        <Keycap tone="orange">Rec</Keycap>
      </Card.Body>
      <Card.Footer>
        <strong>SQ-8</strong>
        <span>8 steps</span>
      </Card.Footer>
    </Card.Root>
  ),
};

const tones = ['cream', 'ink', 'teal', 'coral', 'orange', 'lilac'] as const satisfies readonly CardTone[];

const toneContent: Record<CardTone, ReactNode> = {
  cream: <p style={text}>Longer content in this module makes it the tallest of the row.</p>,
  ink: <p style={text}>One line.</p>,
  teal: <p style={text}>One line.</p>,
  coral: <p style={text}>Longer content, so the second row stretches too.</p>,
  orange: <p style={text}>One line.</p>,
  lilac: <p style={text}>One line.</p>,
};

/**
 * Every tone, the same in both themes: the two neutrals, then the four accents. A swatch sheet, so
 * the accents sit side by side on purpose; a real layout keeps them to about one module in three
 * (see `ModuleProportions`). Each aside holds a lit on light and a lit danger light, to check both
 * against every material. In a grid, modules stretch to the row and their footers line up.
 */
export const ModuleTones: Story = {
  parameters: { width: '44rem' },
  render: () => (
    <div style={grid(3)}>
      {tones.map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Header>
            <Card.Title>{tone[0]?.toUpperCase() + tone.slice(1)}</Card.Title>
            <Card.Description>Muted text</Card.Description>
            <Card.Aside>
              <Led lit label="Power: on" />
              <Led lit tone="danger" label="Clip: on" />
            </Card.Aside>
          </Card.Header>
          <Card.Body>{toneContent[tone]}</Card.Body>
          <Card.Footer>
            <strong>M-1</strong>
            <span>caption</span>
          </Card.Footer>
        </Card.Root>
      ))}
    </div>
  ),
};

/**
 * Modules in a layout: neutral panels carry most of it, and one accent (here teal) marks the module
 * that matters, about one panel in three.
 */
export const ModuleProportions: Story = {
  parameters: { width: '44rem' },
  render: () => (
    <div style={grid(3)}>
      <Card.Root variant="module">
        <Card.Header>
          <Card.Title>Clock</Card.Title>
        </Card.Header>
        <Card.Body style={row}>
          <Keycap defaultPressed>Run</Keycap>
        </Card.Body>
        <Card.Footer>
          <strong>CK-1</strong>
          <span>124 BPM</span>
        </Card.Footer>
      </Card.Root>
      <Card.Root variant="module" tone="teal">
        <Card.Header>
          <Card.Title>Record</Card.Title>
          <Card.Aside>
            <Led lit tone="danger" label="Recording: on" />
          </Card.Aside>
        </Card.Header>
        <Card.Body style={row}>
          <Keycap defaultPressed>Rec</Keycap>
        </Card.Body>
        <Card.Footer>
          <strong>RC-2</strong>
          <span>Track 3</span>
        </Card.Footer>
      </Card.Root>
      <Card.Root variant="module">
        <Card.Header>
          <Card.Title>Loop</Card.Title>
        </Card.Header>
        <Card.Body style={row}>
          <Keycap>Set</Keycap>
        </Card.Body>
        <Card.Footer>
          <strong>LP-3</strong>
          <span>4 bars</span>
        </Card.Footer>
      </Card.Root>
    </div>
  ),
};

/** The intended way to show instruments in an app: a module inside glass keeps its own material and shadow. */
export const ModuleInGlass: Story = {
  render: () => (
    <Card.Root>
      <Card.Header>
        <Card.Title>Live set</Card.Title>
        <Card.Description>Arm a track to record.</Card.Description>
      </Card.Header>
      <Card.Body>
        <Card.Root variant="module" tone="ink">
          <Card.Header>
            <Card.Title render={<h4 />}>Transport</Card.Title>
            <Card.Aside>
              <Led lit tone="danger" label="Recording: on" />
            </Card.Aside>
          </Card.Header>
          <Card.Body style={row}>
            <Keycap tone="orange" defaultPressed>
              Rec
            </Keycap>
          </Card.Body>
        </Card.Root>
      </Card.Body>
    </Card.Root>
  ),
};

/** A glass card over a busy backdrop: the blur turns it into soft colour and the text stays readable. */
export const OnBackdrop: Story = {
  render: () => (
    <div style={{ position: 'relative', display: 'grid' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'flex', gap: 'var(--fader-space-4)', alignItems: 'center' }}>
        <div style={{ flex: 1, blockSize: '70%', borderRadius: 'var(--fader-radius-pill)', background: 'var(--fader-color-orange-face)' }} />
        <div style={{ flex: 1, blockSize: '100%', borderRadius: 'var(--fader-radius-pill)', background: 'var(--fader-color-lilac-face)' }} />
        <div style={{ flex: 1, blockSize: '50%', borderRadius: 'var(--fader-radius-pill)', background: 'var(--fader-color-ink-face)' }} />
      </div>
      <div style={{ padding: 'var(--fader-space-5)' }}>
        <Card.Root>
          <Card.Header>
            <Card.Title>Frosted</Card.Title>
            <Card.Description>Whatever is behind becomes soft colour.</Card.Description>
          </Card.Header>
          <Card.Body>
            <p style={text}>The tint keeps its text at 4.5:1 over any backdrop.</p>
          </Card.Body>
        </Card.Root>
      </div>
    </div>
  ),
};

/**
 * Flat: one flat colour for a short text that deserves it, orange by default. Near-black text, muted text
 * in a deep shade of the hue, no rim, wall, grain or shadow, and the same in both themes. Text and links only.
 */
export const Flat: Story = {
  render: () => (
    <Card.Root variant="flat">
      <Card.Header>
        <Card.Title>Made to be played</Card.Title>
        <Card.Description>Every control on the device works, and the screen shows what the last one did.</Card.Description>
      </Card.Header>
      <Card.Body>
        <ul style={{ margin: 0, paddingInlineStart: '1.25rem' }}>
          <li>Keys that latch</li>
          <li>A knob with a printed scale</li>
        </ul>
      </Card.Body>
      <Card.Footer>Updated on 2 March</Card.Footer>
    </Card.Root>
  ),
};

const flatTones = ['orange', 'lilac', 'teal', 'coral'] as const satisfies readonly CardTone[];

/**
 * The four hues of a flat card. A tone sheet, so they sit side by side on purpose: a view keeps to two
 * accents, a flat card counts as one, and two flat cards of the same hue never touch.
 */
export const FlatTones: Story = {
  parameters: { width: '44rem' },
  render: () => (
    <div style={grid(2, 'var(--fader-space-4)')}>
      {flatTones.map((tone) => (
        <Card.Root key={tone} variant="flat" tone={tone}>
          <Card.Header>
            <Card.Title>{tone[0]?.toUpperCase() + tone.slice(1)}</Card.Title>
            <Card.Description>Muted text, in a deep shade of the hue.</Card.Description>
          </Card.Header>
          <Card.Body>
            <p style={text}>Body text is near-black on every hue.</p>
          </Card.Body>
          <Card.Footer>caption</Card.Footer>
        </Card.Root>
      ))}
    </div>
  ),
};

/**
 * An interactive flat card: `Card.Link` in the title makes the whole card open something. Beside a glass
 * card, as a flat card sits in a group of cards. With keyboard focus, the two-tone ring goes round the card.
 */
export const FlatInteractiveFocused: Story = {
  parameters: { width: '36rem' },
  render: () => (
    <div style={grid(2, 'var(--fader-space-4)')}>
      <Card.Root variant="flat" tone="lilac" render={<article />}>
        <Card.Header>
          <Card.Title>
            <Card.Link href="#">Release notes</Card.Link>
          </Card.Title>
          <Card.Description>What changed this week.</Card.Description>
        </Card.Header>
        <Card.Footer>3 / 12</Card.Footer>
      </Card.Root>
      <Item title="Harbour" description="Four tracks, 92 BPM." />
    </div>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector('a')?.focus();
  },
};

function Item({
  title,
  description,
  action,
  badge,
  slider,
  focusRing,
}: {
  title: string;
  description: string;
  action?: boolean;
  badge?: string;
  slider?: boolean;
  focusRing?: 'inset';
}) {
  return (
    <Card.Root render={<article />} {...(focusRing ? { focusRing } : {})}>
      <Card.Header>
        <Card.Title>
          <Card.Link href="#">{title}</Card.Link>
        </Card.Title>
        <Card.Description>{description}</Card.Description>
        {badge ? (
          <Card.Aside>
            <Badge>{badge}</Badge>
          </Card.Aside>
        ) : null}
      </Card.Header>
      {slider ? (
        <Card.Body>
          <Slider.Root defaultValue={70}>
            <Slider.Label>Preview volume</Slider.Label>
            <Slider.Value />
            <Slider.Control>
              <Slider.Track>
                <Slider.Indicator />
                <Slider.Thumb />
              </Slider.Track>
            </Slider.Control>
          </Slider.Root>
        </Card.Body>
      ) : null}
      {action ? (
        <Card.Footer>
          <Button size="sm">Share</Button>
        </Card.Footer>
      ) : null}
    </Card.Root>
  );
}

/**
 * Interactive glass cards (articles in a feed): the whole card is the link, the badge included; the
 * slider and the footer button stay separate.
 */
export const Interactive: Story = {
  parameters: { width: '36rem' },
  render: () => (
    <div style={grid(2)}>
      <Item title="Night drive" description="Eight tracks, 124 BPM." badge="New" />
      <Item title="Harbour" description="Four tracks, 92 BPM." slider action />
    </div>
  ),
};

/** Keyboard focus on an interactive card: the two-tone ring goes round the whole card, offset from its edge. */
export const InteractiveFocused: Story = {
  ...Interactive,
  play: ({ canvasElement }) => {
    canvasElement.querySelector('a')?.focus();
  },
};

/** Cards packed tighter than the ring needs: `focusRing="inset"` draws it just inside the card's edge. */
export const InteractiveFocusedInset: Story = {
  parameters: { width: '36rem' },
  render: () => (
    <div style={grid(2, 'var(--fader-space-1)')}>
      <Item title="Night drive" description="Eight tracks, 124 BPM." focusRing="inset" />
      <Item title="Harbour" description="Four tracks, 92 BPM." focusRing="inset" />
    </div>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector('a')?.focus();
  },
};

/** Nested interactive cards: the inner card is raised, and its own link stays separate from the outer one. */
export const InteractiveNested: Story = {
  render: () => (
    <Card.Root>
      <Card.Header>
        <Card.Title>
          <Card.Link href="#">Album</Card.Link>
        </Card.Title>
        <Card.Description>Three sessions.</Card.Description>
      </Card.Header>
      <Card.Body>
        <Card.Root>
          <Card.Header>
            <Card.Title render={<h4 />}>
              <Card.Link href="#">Night drive</Card.Link>
            </Card.Title>
          </Card.Header>
        </Card.Root>
      </Card.Body>
    </Card.Root>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelectorAll('a')[1]?.focus();
  },
};
