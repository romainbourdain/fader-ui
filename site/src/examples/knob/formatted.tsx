import { Knob } from 'fader-ui';

export default function KnobFormatted() {
  return (
    <Knob.Root min={-60} max={6} defaultValue={-12} formatValue={(value) => `${value} dB`}>
      <Knob.Dial />
      <Knob.Label>Gain</Knob.Label>
      <Knob.Value />
    </Knob.Root>
  );
}
