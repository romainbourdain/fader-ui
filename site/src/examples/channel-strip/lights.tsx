import { ChannelStrip, Knob, Led } from 'fader-ui';

const lights = [
  { caption: 'Signal', lit: true, tone: 'success' },
  { caption: 'Peak', lit: true, tone: 'warning' },
  { caption: 'Clip', lit: false, tone: 'danger' },
] as const;

export default function ChannelStripLights() {
  return (
    <ChannelStrip.Root>
      <ChannelStrip.Knobs>
        <Knob.Root size="sm" defaultValue={60}>
          <Knob.Dial />
          <Knob.Label>Gain</Knob.Label>
        </Knob.Root>
      </ChannelStrip.Knobs>
      <ChannelStrip.Lights>
        {lights.map(({ caption, lit, tone }) => (
          <ChannelStrip.Light key={caption} caption={caption}>
            <Led lit={lit} tone={tone} label={`${caption}: ${lit ? 'on' : 'off'}`} />
          </ChannelStrip.Light>
        ))}
      </ChannelStrip.Lights>
      <ChannelStrip.Name>Input</ChannelStrip.Name>
    </ChannelStrip.Root>
  );
}
