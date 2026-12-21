import { Keycap } from 'fader-ui';
import { useState } from 'react';

export default function KeycapControlled() {
  const [armed, setArmed] = useState(false);
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'center' }}>
      <Keycap tone="orange" pressed={armed} onPressedChange={setArmed}>
        Record
      </Keycap>
      <span>{armed ? 'Armed' : 'Not armed'}</span>
    </div>
  );
}
