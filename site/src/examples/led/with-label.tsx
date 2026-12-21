import { Led } from 'fader-ui';
import { useState } from 'react';

export default function LedWithLabel() {
  const [recording, setRecording] = useState(true);
  return (
    <button type="button" onClick={() => setRecording((on) => !on)} style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
      <Led tone="danger" lit={recording} label={`Recording: ${recording ? 'on' : 'off'}`} />
      Take 3
    </button>
  );
}
