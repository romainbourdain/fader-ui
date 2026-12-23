import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';

const text = { margin: 0, color: 'var(--fader-color-text)', fontFamily: 'var(--fader-font-family-sans)' } as const;
const muted = { ...text, color: 'var(--fader-color-text-muted)', fontSize: 'var(--fader-font-size-caption)' } as const;
const glass = {
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;
const row = { display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' } as const;

/*
 * Our own portraits, drawn for these stories as inline SVG (no file, no network): a head and shoulders
 * on a two-tone ground. Inline data URLs load without a request, so the image stories are deterministic.
 */
const portrait = (ground: string, ground2: string, skin: string, hair: string, shirt: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
      `<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ground}"/><stop offset="1" stop-color="${ground2}"/></linearGradient>` +
      `<rect width="64" height="64" fill="url(#g)"/>` +
      `<path d="M10 64c2-13 11-19 22-19s20 6 22 19z" fill="${shirt}"/>` +
      `<rect x="27" y="36" width="10" height="10" rx="4" fill="${skin}"/>` +
      `<circle cx="32" cy="27" r="12" fill="${skin}"/>` +
      `<path d="M19.5 27c-1-10 5-16 12.5-16s13.5 6 12.5 16c-2-5-6-8-12.5-8s-10.5 3-12.5 8z" fill="${hair}"/>` +
      `</svg>`,
  )}`;
const ada = portrait('#e7c6a1', '#c98d5a', '#f1d2b6', '#3a2a22', '#2f5d58');
const theo = portrait('#b9c7e6', '#7b8fc2', '#c99a74', '#1d1a18', '#c45a3c');

/** A data URL that is not a valid image: it fails to load at once, without a request. */
const broken = 'data:image/png;base64,AAAA';

/* Our own glyph, drawn for these stories: a head and shoulders, as a line drawing with rounded ends. */
const Person = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8.5" r="4" />
    <path d="M4.5 20.5c.9-4 3.8-6.5 7.5-6.5s6.6 2.5 7.5 6.5" />
  </svg>
);

const meta = {
  title: 'Display/Avatar',
  component: Avatar.Root,
  args: { size: 'md', tone: 'neutral' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    tone: { control: 'inline-radio', options: ['neutral', 'teal', 'coral', 'orange', 'lilac'] },
  },
  render: (args) => (
    <Avatar.Root {...args}>
      <Avatar.Image src={ada} alt="Ada Lindqvist" />
      <Avatar.Fallback role="img" aria-label="Ada Lindqvist">
        AL
      </Avatar.Fallback>
    </Avatar.Root>
  ),
} satisfies Meta<typeof Avatar.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A loaded image covers the circle; the glass rim stays round it. */
export const Default: Story = {};

/** No image: the initials on inset glass. Standing alone, the fallback carries the full name. */
export const Initials: Story = {
  render: (args) => (
    <Avatar.Root {...args}>
      <Avatar.Fallback role="img" aria-label="Ada Lindqvist">
        AL
      </Avatar.Fallback>
    </Avatar.Root>
  ),
};

/** The image fails to load, so the fallback stays. */
export const BrokenImage: Story = {
  render: (args) => (
    <Avatar.Root {...args}>
      <Avatar.Image src={broken} alt="Theo Marsh" />
      <Avatar.Fallback role="img" aria-label="Theo Marsh">
        TM
      </Avatar.Fallback>
    </Avatar.Root>
  ),
};

/**
 * `keepMounted` keeps the image element in the page; once it fails it is hidden, so the fallback shows
 * instead of the browser's broken-image mark.
 */
export const BrokenImageKeptMounted: Story = {
  render: (args) => (
    <Avatar.Root {...args}>
      <Avatar.Image keepMounted src={broken} alt="Theo Marsh" />
      <Avatar.Fallback role="img" aria-label="Theo Marsh">
        TM
      </Avatar.Fallback>
    </Avatar.Root>
  ),
};

/** A glyph instead of initials, when the name is unknown. */
export const IconFallback: Story = {
  render: (args) => (
    <Avatar.Root {...args}>
      <Avatar.Fallback role="img" aria-label="Guest">
        <Person />
      </Avatar.Fallback>
    </Avatar.Root>
  ),
};

/** `sm`, `md` and `lg`, each with an image, initials on inset glass and on a plate, and a glyph. */
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} style={row}>
          <Avatar.Root size={size}>
            <Avatar.Image src={theo} alt="Theo Marsh" />
          </Avatar.Root>
          <Avatar.Root size={size}>
            <Avatar.Fallback role="img" aria-label="Ada Lindqvist">
              AL
            </Avatar.Fallback>
          </Avatar.Root>
          <Avatar.Root size={size} tone="lilac">
            <Avatar.Fallback role="img" aria-label="Wen Okafor">
              WO
            </Avatar.Fallback>
          </Avatar.Root>
          <Avatar.Root size={size}>
            <Avatar.Fallback role="img" aria-label="Guest">
              <Person />
            </Avatar.Fallback>
          </Avatar.Root>
        </div>
      ))}
    </div>
  ),
};

/** Every fallback surface: inset glass, then the four accent plates, to tell people apart. */
export const Tones: Story = {
  render: () => (
    <div style={row}>
      {(
        [
          ['neutral', 'Ada Lindqvist', 'AL'],
          ['teal', 'Theo Marsh', 'TM'],
          ['coral', 'Coralie Benn', 'CB'],
          ['orange', 'Omar Haddad', 'OH'],
          ['lilac', 'Wen Okafor', 'WO'],
        ] as const
      ).map(([tone, name, initials]) => (
        <Avatar.Root key={tone} tone={tone}>
          <Avatar.Fallback role="img" aria-label={name}>
            {initials}
          </Avatar.Fallback>
        </Avatar.Root>
      ))}
    </div>
  ),
};

/** Next to the name, the avatar is decorative: an empty `alt`, and the fallback hidden from screen readers. */
export const WithName: Story = {
  render: () => (
    <div style={{ ...glass, display: 'grid', gap: '0.75rem', inlineSize: '18rem' }}>
      <div style={row}>
        <Avatar.Root>
          <Avatar.Image src={ada} alt="" />
          <Avatar.Fallback aria-hidden="true">AL</Avatar.Fallback>
        </Avatar.Root>
        <div>
          <p style={text}>Ada Lindqvist</p>
          <p style={muted}>Mixing engineer</p>
        </div>
      </div>
      <div style={row}>
        <Avatar.Root tone="teal">
          <Avatar.Fallback aria-hidden="true">TM</Avatar.Fallback>
        </Avatar.Root>
        <div>
          <p style={text}>Theo Marsh</p>
          <p style={muted}>Producer</p>
        </div>
      </div>
    </div>
  ),
};
