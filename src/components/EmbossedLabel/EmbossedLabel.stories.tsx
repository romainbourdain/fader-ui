import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, type CardTone } from '../Card';
import { EmbossedLabel, type EmbossedLabelTone } from './EmbossedLabel';

const text = { margin: 0, color: 'var(--fader-color-text)', fontFamily: 'var(--fader-font-family-sans)' } as const;
const row = { display: 'flex', gap: '0.75rem', alignItems: 'baseline', flexWrap: 'wrap' } as const;
const glass = {
  ...row,
  padding: '1rem',
  borderRadius: 'var(--fader-radius-panel)',
  border: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-rim)',
  outline: 'var(--fader-border-width-hairline) solid var(--fader-color-glass-outline)',
  background: 'var(--fader-color-glass-surface)',
} as const;

// Records, so a new tone fails the typecheck until it is shown here.
const tapeNames: Record<EmbossedLabelTone, string> = { ink: 'Vocals', teal: 'Bus A', coral: 'Drums', orange: 'Spare', lilac: 'Keys' };
const tones = Object.keys(tapeNames) as EmbossedLabelTone[];
const moduleTitles: Record<CardTone, string> = { cream: 'Cream', ink: 'Ink', teal: 'Teal', coral: 'Coral', orange: 'Orange', lilac: 'Lilac' };

const meta = {
  title: 'Hardware/EmbossedLabel',
  component: EmbossedLabel,
  args: { children: 'Vocals' },
  argTypes: { tone: { control: 'inline-radio', options: tones } },
} satisfies Meta<typeof EmbossedLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The default ink tape, on the canvas. */
export const Default: Story = {};

/** Every tape tone, on the canvas. The letters are the same pale off-white on each. */
export const Tones: Story = {
  render: () => (
    <div style={row}>
      {tones.map((tone) => (
        <EmbossedLabel key={tone} tone={tone}>
          {tapeNames[tone]}
        </EmbossedLabel>
      ))}
    </div>
  ),
};

/**
 * Every tape on a module of every tone. On pale faces the deep tape stands out; on ink the pale edge
 * line does, so the default ink tape still reads on the dark theme's default ink module.
 */
export const OnModules: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 27rem)', gap: '0.75rem' }}>
      {(Object.keys(moduleTitles) as CardTone[]).map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Header>
            <Card.Title>{moduleTitles[tone]}</Card.Title>
          </Card.Header>
          <Card.Body style={row}>
            {tones.map((tape) => (
              <EmbossedLabel key={tape} tone={tape}>
                {tapeNames[tape]}
              </EmbossedLabel>
            ))}
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  ),
};

/** On glass the tape is opaque, so the backdrop never shows behind the letters. */
export const OnGlass: Story = {
  render: () => (
    <div style={glass}>
      {tones.map((tone) => (
        <EmbossedLabel key={tone} tone={tone}>
          {tapeNames[tone]}
        </EmbossedLabel>
      ))}
    </div>
  ),
};

/**
 * Inline in a paragraph: the letters sit on the text's baseline, and the line that holds the label
 * grows so the tape never overlaps the lines above and below.
 */
export const InText: Story = {
  render: () => (
    <p style={{ ...text, maxInlineSize: '22rem', lineHeight: 1.5 }}>
      Patch the microphone into the input marked <EmbossedLabel>Vocals</EmbossedLabel> and route it to{' '}
      <EmbossedLabel tone="teal">Bus A</EmbossedLabel> before the take. Leave the last channel free.
    </p>
  ),
};

/** The label takes the font size of the text around it: caption, body, panel title and legend. */
export const Sizes: Story = {
  render: () => (
    <div style={row}>
      {(['caption', 'body', 'title', 'legend'] as const).map((size) => (
        <span key={size} style={{ fontSize: `var(--fader-font-size-${size})` }}>
          <EmbossedLabel tone={size === 'caption' ? 'orange' : 'ink'}>Bus A</EmbossedLabel>
        </span>
      ))}
    </div>
  ),
};

/** In a narrow container, the text wraps and each line becomes its own piece of tape. */
export const Wrapped: Story = {
  render: () => (
    <div style={{ inlineSize: '9rem' }}>
      <EmbossedLabel tone="lilac">Room mics left and right</EmbossedLabel>
    </div>
  ),
};

/**
 * As a module's title: `render` makes the label the heading, and the heading is named by its text.
 * The tape stays on an inline span inside it.
 */
export const AsHeading: Story = {
  render: () => (
    <Card.Root variant="module" tone="cream" style={{ inlineSize: '16rem' }}>
      <Card.Header>
        <EmbossedLabel render={<h3 style={{ margin: 0 }} />}>Drum bus</EmbossedLabel>
      </Card.Header>
      <Card.Body>
        <p style={{ margin: 0 }}>Kick, snare and overheads.</p>
      </Card.Body>
    </Card.Root>
  ),
};

/** Right to left: the text runs from the right; the light, the sheen and the relief do not mirror. */
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" style={{ inlineSize: '9rem' }}>
      <EmbossedLabel tone="teal">Room mics left and right</EmbossedLabel>
    </div>
  ),
};
