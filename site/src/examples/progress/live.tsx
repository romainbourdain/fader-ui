import { Button, Progress } from 'fader-ui';
import { useEffect, useState } from 'react';

export default function ProgressLive() {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const busy = started && value < 100;

  useEffect(() => {
    if (!busy) return;
    const timer = window.setInterval(() => setValue((v) => Math.min(v + 10, 100)), 400);
    return () => window.clearInterval(timer);
  }, [busy]);

  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start', inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Progress.Root value={value} style={{ inlineSize: '100%' }}>
        <Progress.Label>{value === 100 ? 'Bounce finished' : 'Bouncing mix'}</Progress.Label>
        <Progress.Value />
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
      <Button
        size="sm"
        disabled={busy}
        focusableWhenDisabled
        onClick={() => {
          setValue(0);
          setStarted(true);
        }}
      >
        {value === 100 ? 'Bounce again' : 'Bounce'}
      </Button>
    </div>
  );
}
