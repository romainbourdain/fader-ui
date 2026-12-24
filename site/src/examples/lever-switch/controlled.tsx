import { Label, LeverSwitch } from 'fader-ui';
import { useState } from 'react';

export default function LeverSwitchControlled() {
  const [power, setPower] = useState(false);
  return (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <Label style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <LeverSwitch checked={power} onCheckedChange={setPower} light />
        Power
      </Label>
      <span>{power ? 'The unit is on' : 'The unit is off'}</span>
    </div>
  );
}
