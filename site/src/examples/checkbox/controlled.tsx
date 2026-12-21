import { Checkbox, Label } from 'fader-ui';
import { useState } from 'react';

export default function CheckboxControlled() {
  const [snap, setSnap] = useState(true);
  return (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      <Label style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
        <Checkbox checked={snap} onCheckedChange={setSnap} />
        Snap to grid
      </Label>
      <span>Snap is {snap ? 'on' : 'off'}.</span>
    </div>
  );
}
