import { FlipClock } from 'fader-ui';

export default function FlipClockSizes() {
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <FlipClock value="07:59" label="Small" style={{ fontSize: '1.5rem' }} />
      <FlipClock value="07:59" label="Default" />
      <FlipClock value="07:59" label="Large" style={{ fontSize: '4.5rem' }} />
    </div>
  );
}
