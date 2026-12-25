import { Pad } from 'fader-ui';

export default function PadTones() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      <Pad mode="latching" tone="on" defaultPressed>
        Kick
      </Pad>
      <Pad mode="latching" tone="orange" defaultPressed>
        Snare
      </Pad>
      <Pad mode="latching" tone="lilac" defaultPressed>
        Clap
      </Pad>
    </div>
  );
}
