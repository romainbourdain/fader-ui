import { Pad } from 'fader-ui';

export default function PadSizes() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <span style={{ fontSize: '0.75rem' }}>
        <Pad>Kick</Pad>
      </span>
      <Pad>Kick</Pad>
      <span style={{ fontSize: '1.5rem' }}>
        <Pad>Kick</Pad>
      </span>
    </div>
  );
}
