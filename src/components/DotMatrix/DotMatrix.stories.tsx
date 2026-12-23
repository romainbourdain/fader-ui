import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button';
import { Card } from '../Card';
import { DotMatrix, type DotMatrixFrame } from './DotMatrix';

const row = { display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' } as const;
const stack = { display: 'grid', gap: '1rem', justifyItems: 'start' } as const;

const meta = {
  title: 'Hardware/DotMatrix',
  component: DotMatrix,
  args: { text: 'Ready' },
} satisfies Meta<typeof DotMatrix>;

export default meta;
type Story = StoryObj<typeof meta>;

/* Pixel art for the stories, drawn for fader-ui: `.` unlit, `y` yellow, `o` orange, `l` lilac. */

const face = [
  '....yyyyyyyy....',
  '..yy........yy..',
  '.y............y.',
  'y..............y',
  'y...yy....yy...y',
  'y...yy....yy...y',
  'y..............y',
  'y.oo........oo.y',
  'y...l......l...y',
  '.y...llllll...y.',
  '..yy........yy..',
  '....yyyyyyyy....',
];

const faceBlink = face.map((line, i) => (i === 4 ? 'y..............y' : line));

const heart = [
  '.ll...ll.',
  'llll.llll',
  'lllllllll',
  'lllllllll',
  '.lllllll.',
  '..lllll..',
  '...lll...',
  '....l....',
];

/** A week of values as bars, the last day in orange. */
const chart = [
  '..................................ooo..',
  '..................................ooo..',
  '....................yyy...........ooo..',
  '....................yyy.....yyy...ooo..',
  '..yyy...............yyy.....yyy...ooo..',
  '..yyy.......yyy.....yyy.....yyy...ooo..',
  '..yyy...yyy.yyy.....yyy.yyy.yyy...ooo..',
  '..yyy...yyy.yyy.yyy.yyy.yyy.yyy...ooo..',
  '.......................................',
  'yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy',
];

/** The face holds, blinks briefly, and comes back: the last frame is the open face. */
const blinking: DotMatrixFrame[] = [
  { bitmap: face, duration: 1800 },
  { bitmap: faceBlink, duration: 140 },
  { bitmap: face, duration: 600 },
  { bitmap: faceBlink, duration: 140 },
  { bitmap: face },
];

const sentence = 'Now playing: side B, track 4';

/** A short status word in pale yellow, on the default 60 × 11 grid: one line of up to ten characters. */
export const Default: Story = {
  render: () => <DotMatrix text="Ready" />,
};

/** No content: a screen that is on but empty, its grid of unlit cells still visible. */
export const Blank: Story = {
  render: () => <DotMatrix />,
};

/** Text lights in one display colour per screen: pale yellow (default), orange or lilac. */
export const Tones: Story = {
  render: () => (
    <div style={stack}>
      <DotMatrix text="Yellow" />
      <DotMatrix text="Orange" tone="orange" />
      <DotMatrix text="Lilac" tone="lilac" />
    </div>
  ),
};

/** Text aligns to the start (default), the centre or the end, and is centred vertically. */
export const Alignment: Story = {
  render: () => (
    <div style={stack}>
      <DotMatrix text="Start" />
      <DotMatrix text="Centre" align="center" />
      <DotMatrix text="End" align="end" />
    </div>
  ),
};

/** Line breaks stack lines while rows allow: lines are 10 rows apart, so 21 rows hold two. */
export const Lines: Story = {
  render: () => <DotMatrix rows={21} text={'Track 04\n03:27'} />,
};

/**
 * Text wider than the screen, without scrolling, is clipped at the end, its last visible glyph
 * replaced by an ellipsis of three pixels. Lines beyond the rows are dropped the same way.
 */
export const Overflow: Story = {
  render: () => (
    <div style={stack}>
      <DotMatrix text="Overflowing text" />
      <DotMatrix rows={21} text={'First line\nSecond\nThird line'} />
    </div>
  ),
};

/**
 * The whole pixel font: printable ASCII and the symbols (arrows, check, cross, heart, note, bullet,
 * degree, ellipsis). A character the font lacks, like the last one here, shows a hollow box.
 */
export const Font: Story = {
  render: () => (
    <DotMatrix
      columns={96}
      rows={71}
      text={[' !"#$%&\'()*+,-./', '0123456789:;<=>?', '@ABCDEFGHIJKLMNO', 'PQRSTUVWXYZ[\\]^_', '`abcdefghijklmno', 'pqrstuvwxyz{|}~', '←↑→↓✓✗♥♪•°… é'].join('\n')}
    />
  ),
};

/**
 * Pixel art from character rows, mixing the three display colours. Each screen is an image named
 * for its picture; a smaller bitmap is centred on the grid.
 */
export const PixelArt: Story = {
  render: () => (
    <div style={row}>
      <DotMatrix columns={20} rows={14} bitmap={face} aria-label="Smiling face" />
      <DotMatrix columns={13} rows={11} bitmap={heart} aria-label="Heart" />
      <DotMatrix columns={41} rows={11} bitmap={chart} aria-label="Bar chart: seven days, today the highest" />
    </div>
  ),
};

/**
 * Frames played in order, each for its own time, looping. Playback longer than five seconds needs a
 * visible pause control (WCAG 2.2.2), which drives `playing`. Under reduced motion the screen shows
 * the last frame and stays still (as in the visual tests).
 */
export const Animation: Story = {
  render: function Render() {
    const [playing, setPlaying] = useState(true);
    return (
      <div style={row}>
        <DotMatrix columns={20} rows={14} frames={blinking} loop playing={playing} aria-label="Smiling face, blinking" />
        <Button onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</Button>
      </div>
    );
  },
};

/** A frame index set directly shows that frame and holds it: here the open face, the blink, and the last frame. */
export const Frames: Story = {
  render: () => (
    <div style={row}>
      {[0, 1, 4].map((frame) => (
        <DotMatrix key={frame} columns={20} rows={14} frames={blinking} frame={frame} aria-label={`Smiling face, frame ${frame + 1}`} />
      ))}
    </div>
  ),
};

/**
 * Scrolling text wider than the screen enters from the inline end, one column per step, and stops
 * on its start position (here it loops). The full sentence is read once by screen readers, not at
 * each step. A visible control pauses it (WCAG 2.2.2); under reduced motion it stays still, clipped.
 */
export const Scrolling: Story = {
  render: function Render() {
    const [playing, setPlaying] = useState(true);
    return (
      <div style={row}>
        <DotMatrix text={sentence} scroll loop playing={playing} />
        <Button onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</Button>
      </div>
    );
  },
};

/** Scrolling steps set directly: entering, half way, and the final frame at the start position. */
export const ScrollSteps: Story = {
  render: () => (
    <div style={stack}>
      <DotMatrix text={sentence} scroll frame={20} />
      <DotMatrix text={sentence} scroll frame={110} />
      <DotMatrix text={sentence} scroll frame={Number.MAX_SAFE_INTEGER} />
    </div>
  ),
};

/** Medium (default) and large, twice the pixel pitch. */
export const Sizes: Story = {
  render: () => (
    <div style={stack}>
      <DotMatrix text="Medium" />
      <DotMatrix size="large" text="Large" />
    </div>
  ),
};

/** In a container narrower than itself, the screen scales down as a whole: same grid, square pixels. */
export const NarrowContainer: Story = {
  render: () => (
    <div style={{ inlineSize: '10rem', outline: '1px dashed currentcolor' }}>
      <DotMatrix text="Narrow" />
    </div>
  ),
};

/** The screen looks the same on a glass card and on module panels: its bezel makes it an object. */
export const Surfaces: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(20rem, 1fr))', gap: '1rem', inlineSize: '42rem' }}>
      <Card.Root>
        <Card.Body>
          <DotMatrix text="Glass" />
        </Card.Body>
      </Card.Root>
      {(['cream', 'ink', 'teal', 'orange'] as const).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Body>
            <DotMatrix text={tone[0]?.toUpperCase() + tone.slice(1)} tone={tone === 'orange' ? 'lilac' : 'yellow'} />
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  ),
};

/**
 * Pixel text cannot be resized, so essential content also appears as real text (WCAG 1.4.5). Here
 * the screen repeats the visible reading and is marked decorative, so it is not read twice.
 */
export const WithRealText: Story = {
  render: () => (
    <Card.Root>
      <Card.Body>
        <div style={row}>
          <DotMatrix text="21°C" align="center" decorative />
          <span>Room temperature: 21 °C</span>
        </div>
      </Card.Body>
    </Card.Root>
  ),
};

/** Right to left: start alignment moves to the right and scrolling enters from the left; glyphs never mirror. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" style={stack}>
        <DotMatrix text="Start" />
        <DotMatrix text={sentence} scroll frame={20} />
      </div>
    </DirectionProvider>
  ),
};
