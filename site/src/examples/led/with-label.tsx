import { Button, Led } from 'fader-ui';
import { useState } from 'react';

export default function LedWithLabel() {
  const [recording, setRecording] = useState(true);
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <span style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
        <Led tone="danger" lit={recording} label={`Recording: ${recording ? 'on' : 'off'}`} />
        Take 3
      </span>
      <Button size="sm" onClick={() => setRecording((on) => !on)}>
        {recording ? 'Stop' : 'Record'}
      </Button>
    </div>
  );
}
