import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import { Card } from '../Card';
import type { CardTone } from '../Card';
import { Photo, type PhotoProps } from './Photo';
import { broken, hills, night, portrait, tea } from './scenes';

const row: CSSProperties = { display: 'flex', gap: 'var(--fader-space-4)', alignItems: 'flex-start', flexWrap: 'wrap' };
const grid = (columns: number, width: string): CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${columns}, ${width})`,
  gap: 'var(--fader-space-4)',
  alignItems: 'start',
});
const prose: CSSProperties = { margin: 0, color: 'var(--fader-color-text)', fontFamily: 'var(--fader-font-family-sans)' };

const meta = {
  title: 'Display/Photo',
  component: Photo,
  args: { src: hills, alt: 'Green hills at dusk above a still lake, the sun low over the ridge', variant: 'print', tape: 'top', tilt: 'none', bezel: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['print', 'screen'] },
    tape: { control: 'inline-radio', options: ['top', 'corners', 'none'] },
    tilt: { control: 'inline-radio', options: ['none', 'left', 'right'] },
  },
  // A photo takes the width it is given: single photos sit in a column of 16rem.
  decorators: [(Story, { parameters }) => <div style={{ inlineSize: (parameters['width'] as string | undefined) ?? '16rem' }}>{Story()}</div>],
} satisfies Meta<typeof Photo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A print, the default: white paper with a deeper bottom margin, held by a strip of tape across the top. */
export const Default: Story = {
  args: { caption: 'Lake Orta, June' },
};

/** Without a caption the root is a plain element, and the bottom margin stays deeper and empty. */
export const WithoutCaption: Story = {};

/** One strip across the top (default), a strip across each top corner, or none. */
export const Tape: Story = {
  parameters: { width: 'auto' },
  render: (args) => (
    <div style={grid(3, '13rem')}>
      <Photo {...args} tape="top" caption="Top" />
      <Photo {...args} tape="corners" caption="Corners" />
      <Photo {...args} tape="none" caption="None" />
    </div>
  ),
};

/**
 * A tilt turns the whole print, caption included, inside its own box. Every print keeps the same room on
 * every side, so prints with different tape and tilt line up in a row.
 */
export const Tilt: Story = {
  parameters: { width: 'auto' },
  render: (args) => (
    <div style={grid(3, '13rem')}>
      <Photo {...args} tilt="left" tape="corners" caption="Left" />
      <Photo {...args} src={portrait} alt="A woman with dark hair, smiling, in a red sweater" ratio={3 / 4} tilt="none" caption="None" />
      <Photo {...args} src={tea} alt="A cup of tea steaming on a wooden table by a window" tilt="right" caption="Right" />
    </div>
  ),
};

/** `ratio` sets the window; the image covers it, centred and cropped. A print defaults to square. */
export const Ratio: Story = {
  parameters: { width: 'auto' },
  render: (args) => (
    <div style={grid(3, '13rem')}>
      <Photo {...args} caption="1 (default): cropped" />
      <Photo {...args} ratio={4 / 3} caption="4 / 3: the image’s own" />
      <Photo {...args} src={portrait} alt="A woman with dark hair, smiling, in a red sweater" ratio={3 / 4} caption="3 / 4" />
    </div>
  ),
};

/** A caption that does not fit on one line deepens the bottom margin to hold it. */
export const LongCaption: Story = {
  args: { caption: 'The north shore from the ferry, an hour before the storm that closed the pass for two days' },
};

/** Everything is a ratio of the width: border, margin, tape and the screen’s bezel. The scanlines keep their spacing. */
export const Widths: Story = {
  parameters: { width: 'auto' },
  render: (args) => (
    <div style={row}>
      <div style={{ inlineSize: '9rem' }}>
        <Photo {...args} caption="9rem" />
      </div>
      <div style={{ inlineSize: '22rem' }}>
        <Photo {...args} caption="22rem" />
      </div>
      <div style={{ inlineSize: '9rem' }}>
        <Photo {...args} variant="screen" bezel caption="9rem" />
      </div>
      <div style={{ inlineSize: '22rem' }}>
        <Photo {...args} variant="screen" bezel caption="22rem" />
      </div>
    </div>
  ),
};

/** A screen, without a bezel by default: the picture under fine horizontal scanlines, like a filter. 4 / 3 by default. */
export const Screen: Story = {
  args: { variant: 'screen', src: night, alt: 'A city skyline at night, a few windows lit under a crescent moon', caption: 'The late news, 11 pm' },
};

/** `bezel` frames the screen in thick ink, so it stands out on any surface. */
export const ScreenWithBezel: Story = {
  args: { ...Screen.args, bezel: true },
};

/**
 * A failed image keeps the window’s empty look and shows its alt text, which is then the image’s name. The
 * browser’s broken-image icon never shows.
 */
export const Failed: Story = {
  parameters: { width: 'auto' },
  render: (args) => (
    <div style={grid(3, '13rem')}>
      <Photo {...args} src={broken} alt="The team at the summer offsite" caption="August" />
      <Photo {...args} src={broken} variant="screen" alt="The team at the summer offsite" />
      <Photo {...args} src={broken} variant="screen" bezel alt="The team at the summer offsite" />
    </div>
  ),
};

/**
 * The look a photo has before its image arrives: a print’s blank window a shade darker than the paper, a
 * screen’s flat dark tone under the scanlines. Shown with images that failed and have `alt=""` (decorative),
 * which keep exactly that look; a request held open cannot be shown deterministically in a story.
 */
export const Blank: Story = {
  parameters: { width: 'auto' },
  render: (args) => (
    <div style={grid(3, '13rem')}>
      <Photo {...args} src={broken} alt="" />
      <Photo {...args} src={broken} variant="screen" alt="" />
      <Photo {...args} src={broken} variant="screen" bezel alt="" />
    </div>
  ),
};

/** The alt says what is in the picture; the caption adds who, when and where. Neither repeats the other. */
export const AltAndCaption: Story = {
  args: { src: portrait, alt: 'A woman with dark hair, smiling, in a red sweater', ratio: 3 / 4, caption: 'Mira Okafor, head of research, 2026', tilt: 'right' },
};

const accents: CardTone[] = ['teal', 'coral', 'orange', 'lilac'];

function Surface({ tone, children }: { tone?: CardTone | undefined; children: ReactNode }) {
  return tone ? (
    <Card.Root variant="module" tone={tone}>
      <Card.Body>{children}</Card.Body>
    </Card.Root>
  ) : (
    <Card.Root>
      <Card.Body>{children}</Card.Body>
    </Card.Root>
  );
}

function SurfaceRow({ tone, args }: { tone?: CardTone | undefined; args: PhotoProps }) {
  return (
    <Surface tone={tone}>
      <div style={grid(3, '12rem')}>
        <Photo {...args} tilt="left" caption={tone ? `On ${tone}` : 'On glass'} />
        <Photo {...args} variant="screen" src={night} alt="A city skyline at night, a few windows lit under a crescent moon" caption="Bare screen" />
        <Photo {...args} variant="screen" bezel src={night} alt="A city skyline at night, a few windows lit under a crescent moon" caption="With bezel" />
      </div>
    </Surface>
  );
}

/**
 * On glass and on the neutral modules. The print is taped to the panel, its outline and shadow keeping it
 * apart from cream; the bezel's lighter rim keeps the screen apart from ink; a bare screen lies flat on the
 * panel, its caption in the module's text colour.
 */
export const OnGlassAndNeutralModules: Story = {
  parameters: { width: '46rem' },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--fader-gutter)' }}>
      {[undefined, 'cream' as const, 'ink' as const].map((tone) => (
        <SurfaceRow key={tone ?? 'glass'} tone={tone} args={args} />
      ))}
    </div>
  ),
};

/** On the accent modules: the off-white paper and the dark bezel both stand out on every tone. */
export const OnAccentModules: Story = {
  parameters: { width: '46rem' },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--fader-gutter)' }}>
      {accents.map((tone) => (
        <SurfaceRow key={tone} tone={tone} args={args} />
      ))}
    </div>
  ),
};

/** Right to left: the caption follows the text direction; the tilt does not mirror, as it is the print’s pose. */
export const RightToLeft: Story = {
  parameters: { width: 'auto' },
  render: (args) => (
    <div dir="rtl" style={grid(2, '14rem')}>
      <Photo {...args} tilt="left" tape="corners" caption="Lake Orta, June: a caption that wraps onto a second line" />
      <Photo {...args} variant="screen" bezel src={night} alt="A city skyline at night, a few windows lit under a crescent moon" caption="Late news" />
    </div>
  ),
};

/** In a flex row with no width of their own, photos take the photo width token instead of collapsing. */
export const InARow: Story = {
  parameters: { width: 'auto' },
  render: (args) => (
    <div style={{ ...row, flexWrap: 'nowrap' }}>
      <Photo {...args} caption="Print" />
      <Photo {...args} variant="screen" bezel caption="Screen" />
      <p style={prose}>Text beside them.</p>
    </div>
  ),
};
