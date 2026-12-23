import { useEffect, useState } from 'react';
import { Button, LevelMeter } from 'fader-ui';

export default function LevelMeterLive() {
  const [running, setRunning] = useState(false);
  const [meter, setMeter] = useState({ level: -40, peak: -40 });

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setMeter(({ level, peak }) => {
        // A stand-in signal; in an app the value comes from your audio analysis.
        const next = Math.min(0, Math.max(-60, level + (Math.random() - 0.5) * 12));
        // The peak is yours to hold and release: here it holds the highest level until reset.
        return { level: next, peak: Math.max(peak, next) };
      });
    }, 120);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <LevelMeter
        value={meter.level}
        min={-60}
        max={0}
        warning={-18}
        danger={-6}
        peak={meter.peak}
        segments={20}
        formatValue={(value) => `${Math.round(value)} dB`}
        label="Master"
        showValue
      />
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button onClick={() => setRunning((current) => !current)}>{running ? 'Stop' : 'Start'}</Button>
        <Button variant="ghost" onClick={() => setMeter(({ level }) => ({ level, peak: level }))}>
          Reset peak
        </Button>
      </div>
    </div>
  );
}
