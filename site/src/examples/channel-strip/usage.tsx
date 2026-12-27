import { ChannelStrip, Fader, Keycap, Knob, LevelMeter } from 'fader-ui';

export default function ChannelStripUsage() {
  return (
    <ChannelStrip.Root>
      <ChannelStrip.Knobs>
        <Knob.Root size="sm" defaultValue={50}>
          <Knob.Dial />
          <Knob.Label>Gain</Knob.Label>
        </Knob.Root>
      </ChannelStrip.Knobs>
      <ChannelStrip.Keys>
        <Keycap>Mute</Keycap>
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
        <LevelMeter value={60} segments={20} aria-label="Level" />
      </ChannelStrip.Level>
      <ChannelStrip.Name>Vocals</ChannelStrip.Name>
    </ChannelStrip.Root>
  );
}
