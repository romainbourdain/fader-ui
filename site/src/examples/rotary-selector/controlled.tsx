import { RotarySelector } from 'fader-ui';
import { useState } from 'react';

const ranges = [
  { value: 1, legend: '×1' },
  { value: 10, legend: '×10' },
  { value: 100, legend: '×100' },
];

export default function RotarySelectorControlled() {
  const [range, setRange] = useState(10);
  return (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <RotarySelector label="Range" positions={ranges} value={range} onValueChange={setRange} />
      <span>Full scale: {range * 2} V</span>
    </div>
  );
}
