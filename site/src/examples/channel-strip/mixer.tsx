import { ChannelStrip, Fader, Keycap, Knob, LevelMeter, Rack } from 'fader-ui';

const channels = [
  { name: 'Vocals', knobs: ['Gain', 'Tone', 'Pan'], level: 72 },
  { name: 'Keys', knobs: ['Gain'], level: 55, tone: 'teal' },
  { name: 'Drums', knobs: ['Gain', 'Tone', 'Pan'], level: 0, muted: true },
] as const;

export default function ChannelStripMixer() {
  return (
    <Rack.Root render={<section />} aria-label="Mixer" style={{ inlineSize: '100%' }}>
      <Rack.Row role="group" aria-label="Inputs">
        {channels.map((ch) => (
          <ChannelStrip.Root key={ch.name} {...('tone' in ch && { tone: ch.tone })}>
            <ChannelStrip.Knobs>
              {ch.knobs.map((label) => (
                <Knob.Root key={label} size="sm" defaultValue={50}>
                  <Knob.Dial />
                  <Knob.Label>{label}</Knob.Label>
                </Knob.Root>
              ))}
            </ChannelStrip.Knobs>
            <ChannelStrip.Keys>
              <Keycap defaultPressed={'muted' in ch}>Mute</Keycap>
              <Keycap>Solo</Keycap>
            </ChannelStrip.Keys>
            <ChannelStrip.Level>
              <Fader.Root defaultValue={70}>
                <Fader.Control>
                  <Fader.Scale />
                  <Fader.Track>
                    <Fader.Indicator />
                    <Fader.Thumb />
                  </Fader.Track>
                </Fader.Control>
                <Fader.Label>Level</Fader.Label>
              </Fader.Root>
              <LevelMeter value={ch.level} segments={20} warning={70} danger={90} aria-label="Level" />
            </ChannelStrip.Level>
            <ChannelStrip.Name>{ch.name}</ChannelStrip.Name>
          </ChannelStrip.Root>
        ))}
      </Rack.Row>
    </Rack.Root>
  );
}
