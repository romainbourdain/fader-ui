import { Button, Led } from 'fader-ui';
import { useState } from 'react';

export default function LedWithLabel() {
  const [recording, setRecording] = useState(true);
  return (
    <Button onClick={() => setRecording((on) => !on)}>
      <Led tone="danger" lit={recording} label={`Recording: ${recording ? 'on' : 'off'}`} />
      Take 3
    </Button>
  );
}
