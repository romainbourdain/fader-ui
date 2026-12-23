import { Button, Knob } from 'fader-ui';
import { useState } from 'react';

const side = (value: number) => (value === 0 ? 'Centre' : `${Math.abs(value)} ${value < 0 ? 'left' : 'right'}`);

export default function KnobControlled() {
  const [pan, setPan] = useState(0);
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'center' }}>
      <Knob.Root min={-50} max={50} value={pan} onValueChange={setPan} formatValue={side}>
        <Knob.Dial />
        <Knob.Label>Pan</Knob.Label>
        <Knob.Value />
      </Knob.Root>
      <Button size="sm" onClick={() => setPan(0)}>
        Centre
      </Button>
    </div>
  );
}
