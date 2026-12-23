import { Separator } from 'fader-ui';

export default function SeparatorVertical() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', blockSize: '1.5rem' }}>
      <span>120 BPM</span>
      <Separator orientation="vertical" />
      <span>4/4</span>
      <Separator orientation="vertical" />
      <span>C minor</span>
    </div>
  );
}
