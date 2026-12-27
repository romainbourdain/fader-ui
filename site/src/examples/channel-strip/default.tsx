import { ChannelStrip, Fader, Keycap, Knob, Led, LevelMeter } from 'fader-ui';

const dB = (v: number) => `${v} dB`;

export default function ChannelStripDefault() {
  return (
    <ChannelStrip.Root>
      <ChannelStrip.Knobs>
        {['Gain', 'Tone', 'Pan'].map((label, i) => (
          <Knob.Root key={label} size="sm" defaultValue={30 + i * 20}>
            <Knob.Dial />
            <Knob.Label>{label}</Knob.Label>
          </Knob.Root>
        ))}
      </ChannelStrip.Knobs>
      <ChannelStrip.Keys>
        <Keycap>Mute</Keycap>
        <Keycap>Solo</Keycap>
      </ChannelStrip.Keys>
      <ChannelStrip.Lights>
        <ChannelStrip.Light caption="Signal">
          <Led lit tone="success" label="Signal: on" />
        </ChannelStrip.Light>
        <ChannelStrip.Light caption="Clip">
          <Led tone="danger" label="Clip: off" />
        </ChannelStrip.Light>
      </ChannelStrip.Lights>
      <ChannelStrip.Level>
        <Fader.Root min={-60} max={6} defaultValue={-6} formatValue={dB}>
          <Fader.Control>
            <Fader.Scale />
            <Fader.Track>
              <Fader.Indicator />
              <Fader.Thumb />
            </Fader.Track>
          </Fader.Control>
          <Fader.Label>Level</Fader.Label>
          <Fader.Value />
        </Fader.Root>
        <LevelMeter value={60} segments={20} warning={70} danger={90} aria-label="Left level" />
        <LevelMeter value={50} segments={20} warning={70} danger={90} aria-label="Right level" />
      </ChannelStrip.Level>
      <ChannelStrip.Name>Vocals</ChannelStrip.Name>
    </ChannelStrip.Root>
  );
}
