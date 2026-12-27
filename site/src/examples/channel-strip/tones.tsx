import { ChannelStrip, Fader, Knob } from 'fader-ui';

const tones = ['cream', 'ink', 'teal', 'coral', 'orange', 'lilac'] as const;

export default function ChannelStripTones() {
  return (
    <>
      {tones.map((tone) => (
        <ChannelStrip.Root key={tone} tone={tone}>
          <ChannelStrip.Knobs>
            <Knob.Root size="sm" defaultValue={50}>
              <Knob.Dial />
              <Knob.Label>Gain</Knob.Label>
            </Knob.Root>
          </ChannelStrip.Knobs>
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
          </ChannelStrip.Level>
          <ChannelStrip.Name>{tone[0]?.toUpperCase() + tone.slice(1)}</ChannelStrip.Name>
        </ChannelStrip.Root>
      ))}
    </>
  );
}
