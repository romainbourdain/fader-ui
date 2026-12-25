import { Pad } from 'fader-ui';
import { useState } from 'react';

export default function PadLatching() {
  const [looping, setLooping] = useState(false);
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <Pad mode="latching" pressed={looping} onPressedChange={setLooping}>
        Loop
      </Pad>
      <span>{looping ? 'The pattern loops' : 'The pattern plays once'}</span>
    </div>
  );
}
