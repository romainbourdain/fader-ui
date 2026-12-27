import { ChannelStrip, EmbossedLabel, Knob } from 'fader-ui';

export default function ChannelStripEmbossedName() {
  return (
    <>
      {['Kick', 'Snare', 'Overheads'].map((name) => (
        <ChannelStrip.Root key={name}>
          <ChannelStrip.Knobs>
            <Knob.Root size="sm" defaultValue={50}>
              <Knob.Dial />
              <Knob.Label>Gain</Knob.Label>
            </Knob.Root>
          </ChannelStrip.Knobs>
          <ChannelStrip.Name>
            <EmbossedLabel>{name}</EmbossedLabel>
          </ChannelStrip.Name>
        </ChannelStrip.Root>
      ))}
    </>
  );
}
