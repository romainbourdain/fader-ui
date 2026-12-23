import { Label, Switch } from 'fader-ui';
import { useState } from 'react';

export default function SwitchControlled() {
  const [metronome, setMetronome] = useState(false);
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <Label style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
        <Switch checked={metronome} onCheckedChange={setMetronome} />
        Metronome
      </Label>
      <span>{metronome ? 'Clicking on every beat' : 'Silent'}</span>
    </div>
  );
}
