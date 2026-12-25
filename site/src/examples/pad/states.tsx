import { Pad } from 'fader-ui';

export default function PadStates() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      <Pad>Kick</Pad>
      <Pad mode="latching">Mute</Pad>
      <Pad mode="latching" defaultPressed>
        Loop
      </Pad>
    </div>
  );
}
