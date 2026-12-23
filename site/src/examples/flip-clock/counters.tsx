import { FlipClock } from 'fader-ui';

export default function FlipClockCounters() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <FlipClock value="0042" valueText="42 tasks done" label="Tasks done" />
      <FlipClock value=" -3" valueText="minus 3 degrees" label="Temperature" />
      <FlipClock value="12.5" label="Distance in kilometres" />
    </div>
  );
}
