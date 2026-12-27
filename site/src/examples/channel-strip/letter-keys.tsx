import { ChannelStrip, Keycap, Knob } from 'fader-ui';

export default function ChannelStripLetterKeys() {
  return (
    <ChannelStrip.Root>
      <ChannelStrip.Knobs>
        <Knob.Root size="sm" defaultValue={50}>
          <Knob.Dial />
          <Knob.Label>Pan</Knob.Label>
        </Knob.Root>
      </ChannelStrip.Knobs>
      <ChannelStrip.Keys>
        <div style={{ display: 'flex', gap: 'var(--fader-space-2)' }}>
          <Keycap aria-label="Mute">M</Keycap>
          <Keycap aria-label="Solo">S</Keycap>
        </div>
      </ChannelStrip.Keys>
      <ChannelStrip.Name>Guitar</ChannelStrip.Name>
    </ChannelStrip.Root>
  );
}
