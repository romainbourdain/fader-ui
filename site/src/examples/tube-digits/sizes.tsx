import { TubeDigits } from 'fader-ui';

export default function TubeDigitsSizes() {
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <TubeDigits value="12.5" label="Body size" style={{ fontSize: '1rem' }} />
      <TubeDigits value="12.5" label="Default" />
      <TubeDigits value="12.5" label="Large" style={{ fontSize: '4.5rem' }} />
    </div>
  );
}
