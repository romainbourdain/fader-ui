import { Button, Led } from 'fader-ui';
import { useState } from 'react';

export default function LedContinuous() {
  const [blinking, setBlinking] = useState(true);
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <span style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
        <Led tone="warning" lit activity={blinking ? 'blink' : undefined} continuous />
        Searching
      </span>
      <Button size="sm" onClick={() => setBlinking((on) => !on)}>
        {blinking ? 'Stop blinking' : 'Blink'}
      </Button>
    </div>
  );
}
