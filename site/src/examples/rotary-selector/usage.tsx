import { RotarySelector } from 'fader-ui';

export default function RotarySelectorUsage() {
  return (
    <RotarySelector
      label="Wave"
      positions={[
        { value: 'sine', legend: 'Sine' },
        { value: 'square', legend: 'Square' },
        { value: 'saw', legend: 'Saw' },
      ]}
      onValueChange={(value) => console.log(value)}
    />
  );
}
