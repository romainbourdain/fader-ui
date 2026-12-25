import { Pad } from 'fader-ui';

export default function PadDisabled() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      <Pad disabled>Kick</Pad>
      <Pad mode="latching" disabled defaultPressed>
        Loop
      </Pad>
    </div>
  );
}
