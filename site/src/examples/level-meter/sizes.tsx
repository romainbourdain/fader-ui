import { LevelMeter } from 'fader-ui';

export default function LevelMeterSizes() {
  return (
    <div style={{ display: 'grid', gap: '1.5rem', justifyItems: 'start' }}>
      <p style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', margin: 0 }}>
        Microphone <LevelMeter size="compact" orientation="horizontal" value={55} aria-label="Microphone level" />
      </p>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <LevelMeter size="compact" value={55} label="Compact" />
        <LevelMeter value={55} label="Instrument" />
        <LevelMeter variant="grille" size="compact" value={55} label="Compact" />
        <LevelMeter variant="grille" value={55} label="Instrument" />
      </div>
    </div>
  );
}
