import { useEffect, useState } from 'react';
import { Button, Gauge } from 'fader-ui';

export default function GaugeLive() {
  const [running, setRunning] = useState(false);
  const [load, setLoad] = useState(40);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      // A stand-in reading; in an app the value comes from your data.
      setLoad((current) => Math.min(100, Math.max(0, current + (Math.random() - 0.5) * 30)));
    }, 600);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <Gauge
        value={load}
        warning={70}
        danger={90}
        // The peak is yours to decide: here it is lit while the load is in the danger zone.
        peak={load >= 90}
        formatValue={(value) => String(Math.round(value))}
        unit="%"
        label="CPU"
        showValue
      />
      <Button onClick={() => setRunning((current) => !current)}>{running ? 'Stop' : 'Start'}</Button>
    </div>
  );
}
