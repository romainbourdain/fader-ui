import { Button, Led } from 'fader-ui';
import { useState } from 'react';

export default function LedActivity() {
  const [take, setTake] = useState(0);
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <span key={`blink-${take}`} style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
        <Led tone="danger" lit activity="blink" />
        Armed
      </span>
      <span key={`pulse-${take}`} style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
        <Led lit activity="pulse" />
        Listening
      </span>
      <Button size="sm" onClick={() => setTake((n) => n + 1)}>
        Replay
      </Button>
    </div>
  );
}
