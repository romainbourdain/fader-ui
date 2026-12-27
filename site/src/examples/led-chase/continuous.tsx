import { Button, LedChase } from 'fader-ui';
import { useState } from 'react';

export default function LedChaseContinuous() {
  const [scanning, setScanning] = useState(true);
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <LedChase lit={scanning} continuous tone="success" />
      {scanning ? 'Scanning' : 'Idle'}
      <Button size="sm" onClick={() => setScanning((on) => !on)}>
        {scanning ? 'Stop' : 'Scan'}
      </Button>
    </div>
  );
}
