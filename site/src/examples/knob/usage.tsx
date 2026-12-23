import { Knob } from 'fader-ui';

export default function KnobUsage() {
  return (
    <Knob.Root defaultValue={60} onValueChange={(value) => console.log(value)}>
      <Knob.Dial />
      <Knob.Label>Volume</Knob.Label>
      <Knob.Value />
    </Knob.Root>
  );
}
