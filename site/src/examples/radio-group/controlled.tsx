import { Label, Radio, RadioGroup } from 'fader-ui';
import { useState } from 'react';

export default function RadioGroupControlled() {
  const [format, setFormat] = useState('wav');
  return (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      <RadioGroup<string> aria-label="Bounce format" value={format} onValueChange={setFormat}>
        <Label>
          <Radio value="wav" />
          WAV
        </Label>
        <Label>
          <Radio value="flac" />
          FLAC
        </Label>
      </RadioGroup>
      <span>The mix bounces to {format.toUpperCase()}.</span>
    </div>
  );
}
