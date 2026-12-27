import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import type { CardTone } from '../Card';
import { DirectionProvider } from '../DirectionProvider';
import { EmbossedLabel } from '../EmbossedLabel';
import { Fader } from '../Fader';
import { Keycap } from '../Keycap';
import { Knob } from '../Knob';
import { Led } from '../Led';
import { LevelMeter } from '../LevelMeter';
import { Rack } from '../Rack';
import { ChannelStrip } from './ChannelStrip';

const strips = { display: 'flex', flexWrap: 'wrap', gap: 'var(--fader-gutter)', alignItems: 'stretch' } as const;
const pair = { display: 'flex', gap: 'var(--fader-space-2)' } as const;
const dB = (v: number) => `${v} dB`;

/** A knob with its label under it. */
function Pot({ label, value }: { label: string; value: number }) {
  return (
    <Knob.Root size="sm" defaultValue={value}>
      <Knob.Dial />
      <Knob.Label>{label}</Knob.Label>
    </Knob.Root>
  );
}

/** A light item: the Led is named with the caption and its state. */
function Light({ caption, lit = false, tone = 'success' }: { caption: string; lit?: boolean; tone?: 'success' | 'danger' | 'warning' }) {
  return (
    <ChannelStrip.Light caption={caption}>
      <Led lit={lit} tone={tone} label={`${caption}: ${lit ? 'on' : 'off'}`} />
    </ChannelStrip.Light>
  );
}

/**
 * A fader of the default travel, its label and readout under it, and one or two meters of 20 segments
 * (about the fader's travel long) with no visible label.
 */
function Level({ value = -6, level = 60, stereo = true, label = true }: { value?: number; level?: number; stereo?: boolean; label?: boolean }) {
  const meter = (name: string, v: number) => (
    <LevelMeter value={v} segments={20} warning={70} danger={90} aria-label={name} formatValue={(n) => `${n}%`} />
  );
  return (
    <ChannelStrip.Level>
      <Fader.Root min={-60} max={6} defaultValue={value} formatValue={dB}>
        <Fader.Control>
          <Fader.Scale />
          <Fader.Track>
            <Fader.Indicator />
            {label ? <Fader.Thumb /> : <Fader.Thumb aria-label="Level" />}
          </Fader.Track>
        </Fader.Control>
        {label && <Fader.Label>Level</Fader.Label>}
        {label && <Fader.Value />}
      </Fader.Root>
      {stereo ? (
        <>
          {meter('Left level', level)}
          {meter('Right level', Math.max(0, level - 10))}
        </>
      ) : (
        meter('Signal level', level)
      )}
    </ChannelStrip.Level>
  );
}

interface StripProps {
  name: ReactNode;
  tone?: CardTone;
  knobs?: string[];
  muted?: boolean;
  signal?: boolean;
  clip?: boolean;
  stereo?: boolean;
  level?: number;
}

/** The documented order: knobs, keys, lights, level, name. */
function Strip({ name, tone, knobs = ['Gain', 'Tone', 'Pan'], muted = false, signal = true, clip = false, stereo = true, level = 60 }: StripProps) {
  return (
    <ChannelStrip.Root {...(tone && { tone })}>
      <ChannelStrip.Knobs>
        {knobs.map((k, i) => (
          <Pot key={k} label={k} value={30 + i * 20} />
        ))}
      </ChannelStrip.Knobs>
      <ChannelStrip.Keys>
        <Keycap defaultPressed={muted}>Mute</Keycap>
        <Keycap>Solo</Keycap>
      </ChannelStrip.Keys>
      <ChannelStrip.Lights>
        <Light caption="Signal" lit={signal} />
        <Light caption="Clip" lit={clip} tone="danger" />
      </ChannelStrip.Lights>
      <Level stereo={stereo} level={level} />
      <ChannelStrip.Name>{name}</ChannelStrip.Name>
    </ChannelStrip.Root>
  );
}

const meta = {
  title: 'Hardware/ChannelStrip',
  component: ChannelStrip.Root,
} satisfies Meta<typeof ChannelStrip.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * One channel in the documented order: three knobs, the mute and solo keys, the signal and clip lights,
 * the fader beside a stereo pair of meters, and the name. Engraved lines run between the sections.
 */
export const Default: Story = {
  render: () => <Strip name="Vocals" />,
};

/**
 * The strip in every Card tone, the theme's neutral first. A swatch sheet, so the accents sit side by
 * side on purpose; a real mixer keeps them to about one strip in three. The instruments keep their looks.
 */
export const Tones: Story = {
  render: () => (
    <div style={strips}>
      <Strip name="Default" knobs={['Gain']} />
      {(['cream', 'ink', 'teal', 'coral', 'orange', 'lilac'] as const).map((tone) => (
        <Strip key={tone} name={tone[0]?.toUpperCase() + tone.slice(1)} tone={tone} knobs={['Gain']} />
      ))}
    </div>
  ),
};

/**
 * A mixer: strips side by side in a rack row. Each keeps its own width; stretched to the tallest, the
 * knobs line up along the top and the faders and names along the bottom, whatever the number of knobs
 * on each channel. A two-line name keeps its fader in line; a muted channel shows it on its mute key.
 */
export const Mixer: Story = {
  render: () => (
    <Rack.Root render={<section />} aria-label="Mixer">
      <Rack.Row role="group" aria-label="Inputs">
        <Strip name="Vocals" level={72} />
        <Strip name="Bass guitar" knobs={['Gain', 'Pan']} stereo={false} level={45} />
        <Strip name="Keys" tone="teal" knobs={['Gain']} level={55} />
        <Strip name="Drums" muted signal={false} level={0} />
      </Rack.Row>
    </Rack.Root>
  ),
};

/**
 * The zero line: each fader at its minimum beside a meter whose lowest segment is lit. The index line and
 * the segment's centre sit on one line, with the fader's label and readout shown, without them, and with a
 * small cap.
 */
export const ZeroLine: Story = {
  render: () => (
    <div style={strips}>
      <ChannelStrip.Root>
        <Level value={-60} level={5} stereo={false} />
        <ChannelStrip.Name>Labelled</ChannelStrip.Name>
      </ChannelStrip.Root>
      <ChannelStrip.Root>
        <Level value={-60} level={5} stereo={false} label={false} />
        <ChannelStrip.Name>Bare</ChannelStrip.Name>
      </ChannelStrip.Root>
      <ChannelStrip.Root>
        <ChannelStrip.Level>
          <Fader.Root size="sm" defaultValue={0}>
            <Fader.Control>
              <Fader.Scale />
              <Fader.Track>
                <Fader.Indicator />
                <Fader.Thumb />
              </Fader.Track>
            </Fader.Control>
            <Fader.Label>Level</Fader.Label>
          </Fader.Root>
          <LevelMeter value={5} segments={20} aria-label="Level" />
        </ChannelStrip.Level>
        <ChannelStrip.Name>Small cap</ChannelStrip.Name>
      </ChannelStrip.Root>
    </div>
  ),
};

/**
 * Lights: lit and unlit, each named by its caption and state ("Clip: on"). Items that do not fit the
 * strip's width wrap onto a second row.
 */
export const Lights: Story = {
  render: () => (
    <div style={strips}>
      <ChannelStrip.Root>
        <ChannelStrip.Knobs>
          <Pot label="Gain" value={80} />
        </ChannelStrip.Knobs>
        <ChannelStrip.Lights>
          <Light caption="Signal" lit />
          <Light caption="Clip" lit tone="danger" />
        </ChannelStrip.Lights>
        <ChannelStrip.Name>Hot</ChannelStrip.Name>
      </ChannelStrip.Root>
      <ChannelStrip.Root>
        <ChannelStrip.Knobs>
          <Pot label="Gain" value={50} />
        </ChannelStrip.Knobs>
        <ChannelStrip.Lights>
          <Light caption="Signal" lit />
          <Light caption="Peak" lit tone="warning" />
          <Light caption="Clip" tone="danger" />
        </ChannelStrip.Lights>
        <ChannelStrip.Name>Wrapped</ChannelStrip.Name>
      </ChannelStrip.Root>
    </div>
  ),
};

/**
 * Single-letter keys, set side by side in a row of the consumer's own. Each is named by what it does,
 * starting with its letter ("M" is "Mute").
 */
export const LetterKeys: Story = {
  render: () => (
    <ChannelStrip.Root>
      <ChannelStrip.Knobs>
        <Pot label="Gain" value={60} />
        <Pot label="Pan" value={50} />
      </ChannelStrip.Knobs>
      <ChannelStrip.Keys>
        <div style={pair}>
          <Keycap aria-label="Mute" defaultPressed>
            M
          </Keycap>
          <Keycap aria-label="Solo">S</Keycap>
        </div>
        <Keycap tone="coral">Rec</Keycap>
      </ChannelStrip.Keys>
      <Level stereo={false} />
      <ChannelStrip.Name>Guitar</ChannelStrip.Name>
    </ChannelStrip.Root>
  ),
};

/**
 * Names on label tape (`EmbossedLabel`, default ink tape) for a hand-labelled desk, on the theme's neutral,
 * cream and ink strips: the tape keeps its edge line on every tone. A name on tape takes two of the tape's
 * own lines, so taped names line up with each other.
 */
export const EmbossedName: Story = {
  render: () => (
    <div style={strips}>
      {([undefined, 'cream', 'ink'] as const).map((tone, i) => (
        <ChannelStrip.Root key={tone ?? 'neutral'} {...(tone && { tone })}>
          <ChannelStrip.Knobs>
            <Pot label="Gain" value={40 + i * 10} />
          </ChannelStrip.Knobs>
          <Level stereo={false} level={40 + i * 15} />
          <ChannelStrip.Name>
            <EmbossedLabel>{['Kick', 'Snare', 'Overheads'][i]}</EmbossedLabel>
          </ChannelStrip.Name>
        </ChannelStrip.Root>
      ))}
    </div>
  ),
};

/** Only a level and a name: the sections are optional, and the line runs only between two that are present. */
export const Minimal: Story = {
  render: () => (
    <ChannelStrip.Root tone="ink">
      <Level label={false} />
      <ChannelStrip.Name>Master</ChannelStrip.Name>
    </ChannelStrip.Root>
  ),
};

// Keyboard focus on the fader: its ring, drawn outside the control, is not clipped by the strip.
export const Focused: Story = {
  render: () => <Strip name="Vocals" knobs={['Gain']} />,
  play: ({ canvasElement }) => {
    // The fader is the strip's last slider (the knobs come first in source order).
    const sliders = canvasElement.querySelectorAll<HTMLInputElement>('input[type="range"]');
    sliders[sliders.length - 1]?.focus();
  },
};

/**
 * Narrow: on a 320 px wide screen, a rack of strips wraps to as many strips per line as fit; each strip
 * keeps its width and its instruments their size.
 */
export const Narrow: Story = {
  render: () => (
    <div style={{ inlineSize: '20rem' }}>
      <Rack.Root>
        <Rack.Row>
          <Strip name="Vocals" knobs={['Gain']} stereo={false} />
          <Strip name="Bass" knobs={['Gain']} stereo={false} />
        </Rack.Row>
      </Rack.Root>
    </div>
  ),
};

/** Right to left: in the Level section the fader moves to the right and the meters to the left; the scale stays outside. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Strip name="Vocals" knobs={['Gain']} />
      </div>
    </DirectionProvider>
  ),
};
