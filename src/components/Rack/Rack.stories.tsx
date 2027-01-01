import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { Card, type CardTone } from '../Card';
import { DirectionProvider } from '../DirectionProvider';
import { Keycap } from '../Keycap';
import { Knob } from '../Knob';
import { Led } from '../Led';
import { Rack } from './Rack';

const text = { margin: 0 } as const;
const row = { display: 'flex', gap: 'var(--fader-space-3)', alignItems: 'center', flexWrap: 'wrap' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

/** A small module: a title, some content and a footer name. */
function Module({ title, tone, children, name }: { title: string; tone?: CardTone; children?: ReactNode; name: string }) {
  return (
    <Card.Root variant="module" {...(tone && { tone })}>
      <Card.Header>
        <Card.Title>{title}</Card.Title>
      </Card.Header>
      {children && <Card.Body>{children}</Card.Body>}
      <Card.Footer>
        <strong>{name}</strong>
      </Card.Footer>
    </Card.Root>
  );
}

/** A channel module: one knob, its light and a name. */
function Channel({ n, tone, lit = false }: { n: number; tone?: CardTone; lit?: boolean }) {
  return (
    <Card.Root variant="module" {...(tone && { tone })}>
      <Card.Header>
        <Card.Title>Ch {n}</Card.Title>
        <Card.Aside>
          <Led lit={lit} tone="success" label={`Signal: ${lit ? 'on' : 'off'}`} />
        </Card.Aside>
      </Card.Header>
      <Card.Body>
        <Knob.Root size="sm" defaultValue={40 + n * 10}>
          <Knob.Dial />
          <Knob.Label>Gain</Knob.Label>
        </Knob.Root>
      </Card.Body>
    </Card.Root>
  );
}

const centred = { display: 'grid', placeItems: 'center' } as const;
const pair = { display: 'flex', gap: 'var(--fader-space-4)', justifyContent: 'center' } as const;

/** A module with a pair of small knobs: together, with their scales, they span about three quarters of its body. */
function Pair({ title, tone, knobs }: { title: string; tone?: CardTone; knobs: [string, string] }) {
  return (
    <Card.Root variant="module" {...(tone && { tone })}>
      <Card.Header>
        <Card.Title>{title}</Card.Title>
      </Card.Header>
      <Card.Body style={pair}>
        {knobs.map((label, i) => (
          <Knob.Root key={label} size="sm" defaultValue={35 + i * 30}>
            <Knob.Dial />
            <Knob.Label>{label}</Knob.Label>
          </Knob.Root>
        ))}
      </Card.Body>
    </Card.Root>
  );
}

/**
 * A mosaic: a tall module, three shares wide, beside a stack of two, two shares wide. Each module is
 * sized to its instruments (visual-language *Scale and fill*): the large dial spans about three fifths
 * of its module's body, and each pair of small ones about three quarters of theirs.
 */
function Mosaic() {
  return (
    <Rack.Root ears={false}>
      <Rack.Row>
        <Rack.Cell span={3}>
          <Card.Root variant="module" tone="orange">
            <Card.Header>
              <Card.Title>Drive</Card.Title>
              <Card.Aside>
                <Led lit label="Drive: on" />
              </Card.Aside>
            </Card.Header>
            <Card.Body style={centred}>
              <Knob.Root size="lg" finish="dark" defaultValue={70} formatValue={(value) => `${value} %`}>
                <Knob.Dial />
                <Knob.Label>Amount</Knob.Label>
                <Knob.Value />
              </Knob.Root>
            </Card.Body>
          </Card.Root>
        </Rack.Cell>
        <Rack.Cell span={2}>
          <Pair title="Tone" knobs={['Low', 'High']} />
          <Pair title="Send" tone="ink" knobs={['Delay', 'Reverb']} />
        </Rack.Cell>
      </Rack.Row>
    </Rack.Root>
  );
}

const meta = {
  title: 'Hardware/Rack',
  component: Rack.Root,
  // Racks fill their container: a column of 44rem unless the story sets another width.
  decorators: [(Story, { parameters }) => <div style={{ inlineSize: (parameters['width'] as string | undefined) ?? '44rem' }}>{Story()}</div>],
} satisfies Meta<typeof Rack.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Stacked, the default: every module spans the tray, one above another, a rack gutter apart. The ears sit
 * on both sides, two screws each, every slot turned its own fixed way.
 */
export const Stacked: Story = {
  render: () => (
    <Rack.Root>
      <Module title="Clock" name="CK-1">
        <div style={row}>
          <Keycap defaultPressed>Run</Keycap>
          <Keycap>Tap</Keycap>
        </div>
      </Module>
      <Module title="Delay" tone="teal" name="DL-2">
        <p style={text}>Ping-pong, 3/16 note, 40% feedback.</p>
      </Module>
      <Module title="Output" name="OUT">
        <p style={text}>Stereo, -6 dB headroom.</p>
      </Module>
    </Rack.Root>
  ),
};

/**
 * Rows: modules side by side share the row's width and stretch to the tallest, so their footers line
 * up. Full-width modules and rows mix in one rack.
 */
export const Rows: Story = {
  render: () => (
    <Rack.Root>
      <Rack.Row>
        <Module title="Oscillator" name="VCO">
          <p style={text}>Saw and square, mixed. The longest text in this row makes it tall.</p>
        </Module>
        <Module title="Filter" tone="coral" name="VCF">
          <p style={text}>Low-pass.</p>
        </Module>
        <Module title="Envelope" name="ENV">
          <p style={text}>Fast attack.</p>
        </Module>
      </Rack.Row>
      <Module title="Output" name="OUT">
        <p style={text}>Stereo, -6 dB headroom.</p>
      </Module>
    </Rack.Root>
  ),
};

/** Without ears (`ears={false}`): the tray alone with its rim and no rails round it, the plain chassis. */
export const WithoutEars: Story = {
  render: () => (
    <Rack.Root ears={false}>
      <Rack.Row>
        <Module title="Clock" name="CK-1">
          <p style={text}>124 BPM.</p>
        </Module>
        <Module title="Delay" tone="lilac" name="DL-2">
          <p style={text}>3/16 note.</p>
        </Module>
      </Rack.Row>
    </Rack.Root>
  ),
};

/**
 * Modules in every Card tone, the two neutrals and the four accents, on the theme's chassis. A swatch
 * sheet, so the accents sit side by side on purpose; a real rack keeps them to about one in three.
 */
export const ModuleTones: Story = {
  render: () => (
    <Rack.Root>
      <Rack.Row>
        <Module title="Cream" tone="cream" name="M-1" />
        <Module title="Ink" tone="ink" name="M-2" />
        <Module title="Teal" tone="teal" name="M-3" />
      </Rack.Row>
      <Rack.Row>
        <Module title="Coral" tone="coral" name="M-4" />
        <Module title="Orange" tone="orange" name="M-5" />
        <Module title="Lilac" tone="lilac" name="M-6" />
      </Rack.Row>
    </Rack.Root>
  ),
};

/**
 * A row that does not fit wraps: the modules continue on a new line in source order, from the inline
 * start, and each line stretches to its own tallest module. No module gets narrower than about 12x
 * the body text size.
 */
export const Wrapped: Story = {
  parameters: { width: '34rem' },
  render: () => (
    <Rack.Root>
      <Rack.Row>
        <Module title="One" name="M-1">
          <p style={text}>Two lines of text in the first module.</p>
        </Module>
        <Module title="Two" name="M-2" />
        <Module title="Three" tone="teal" name="M-3" />
        <Module title="Four" name="M-4" />
      </Rack.Row>
    </Rack.Root>
  ),
};

/**
 * Narrow: a rack narrower than about 20x the body text size (a phone held upright, a narrow column)
 * leaves its ears, their screws and the rails out, and looks as it does without ears. The row wraps to one
 * module per line. Nothing scrolls sideways.
 */
export const Narrow: Story = {
  parameters: { width: '18rem' },
  render: () => (
    <Rack.Root>
      <Rack.Row>
        <Module title="Clock" name="CK-1">
          <p style={text}>124 BPM.</p>
        </Module>
        <Module title="Delay" tone="orange" name="DL-2">
          <p style={text}>3/16 note.</p>
        </Module>
      </Rack.Row>
    </Rack.Root>
  ),
};

/**
 * A mixer: a rack that is a major part of the page, rendered as a named `section` (a region
 * landmark), with a row of channel modules named as a group.
 */
export const Mixer: Story = {
  // Wide enough for four channels on one line (each at least the module minimum).
  parameters: { width: '58rem' },
  render: () => (
    <Rack.Root render={<section />} aria-label="Mixer">
      <Rack.Row role="group" aria-label="Inputs">
        <Channel n={1} lit />
        <Channel n={2} tone="teal" lit />
        <Channel n={3} />
        <Channel n={4} lit />
      </Rack.Row>
    </Rack.Root>
  ),
};

/** On a glass surface: the rack is opaque and looks the same as on the canvas. */
export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      <Rack.Root>
        <Rack.Row>
          <Module title="Clock" name="CK-1">
            <p style={text}>124 BPM.</p>
          </Module>
          <Module title="Output" tone="ink" name="OUT">
            <p style={text}>Stereo.</p>
          </Module>
        </Rack.Row>
      </Rack.Root>
    </div>
  ),
};

/** Right to left: rows fill from the inline start (the right); the ears and their seams mirror. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Rack.Root>
          <Rack.Row>
            <Module title="One" tone="coral" name="M-1">
              <p style={text}>First in source order</p>
            </Module>
            <Module title="Two" name="M-2" />
            <Module title="Three" name="M-3" />
          </Rack.Row>
        </Rack.Root>
      </div>
    </DirectionProvider>
  ),
};

/**
 * Cells: a `Rack.Cell` takes `span` shares of its row and stacks its modules, so a tall module stands
 * beside two stacked ones. The cells are as tall as the tallest, and the two stacked modules share that
 * height. Without ears, as a showcase device is.
 */
export const Cells: Story = {
  parameters: { width: '32rem' },
  render: () => <Mosaic />,
};

/**
 * Shares by span: a row shares its width among its cells in proportion to their spans. First row: cells
 * of 2 and 1, two thirds and one third. Second row: cells of 1, 1 and 2, a quarter, a quarter and a half,
 * so its last gutter lines up with none of the first row's. Third row: a cell of 2 beside a module placed
 * directly in the row. That module counts as 1 but keeps its own padding and border on top of its share,
 * so it is a little wider than the cell of 1 in the first row, and the gutters of the two rows do not
 * quite line up: exact shares need every module in a cell.
 */
export const SharesBySpan: Story = {
  parameters: { width: '58rem' },
  render: () => (
    <Rack.Root>
      <Rack.Row>
        <Rack.Cell span={2}>
          <Module title="Two shares" name="M-1" />
        </Rack.Cell>
        <Rack.Cell>
          <Module title="One share" tone="lilac" name="M-2" />
        </Rack.Cell>
      </Rack.Row>
      <Rack.Row>
        <Rack.Cell>
          <Module title="One share" name="M-3" />
        </Rack.Cell>
        <Rack.Cell>
          <Module title="One share" tone="ink" name="M-4" />
        </Rack.Cell>
        <Rack.Cell span={2}>
          <Module title="Two shares" name="M-5" />
        </Rack.Cell>
      </Rack.Row>
      <Rack.Row>
        <Rack.Cell span={2}>
          <Module title="Two shares" name="M-6" />
        </Rack.Cell>
        <Module title="One, no cell" name="M-7" />
      </Rack.Row>
    </Rack.Root>
  ),
};

/**
 * At the module minimum: whatever its span, a cell never gets narrower than an ordinary module (about
 * 12x the body text size), and neither does a module placed directly beside it. In a rack about 26x
 * wide, a cell of 3 and a module still sit side by side, each at about the minimum, and no longer three
 * to one.
 */
export const CellsAtTheMinimum: Story = {
  parameters: { width: '26rem' },
  render: () => (
    <Rack.Root ears={false}>
      <Rack.Row>
        <Rack.Cell span={3}>
          <Pair title="Tone" knobs={['Low', 'High']} />
        </Rack.Cell>
        <Pair title="Send" tone="ink" knobs={['Delay', 'Reverb']} />
      </Rack.Row>
    </Rack.Root>
  ),
};

/**
 * One cell per line: in a rack narrower than two modules, as on a 320 px wide phone, the cells that do
 * not fit continue on a new line of the row, in source order, and each takes its whole line. A stack
 * stays a stack. Nothing scrolls sideways.
 */
export const CellsOnePerLine: Story = {
  parameters: { width: '18rem' },
  render: () => <Mosaic />,
};

/** Right to left: the cells fill the row from the inline start (the right); each stack still runs from top to bottom. */
export const CellsRightToLeft: Story = {
  parameters: { width: '32rem' },
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Mosaic />
      </div>
    </DirectionProvider>
  ),
};
