import { Knob } from 'fader-ui';

export default function KnobDefault() {
  return (
    <Knob.Root defaultValue={60}>
      <Knob.Dial />
      <Knob.Label>Volume</Knob.Label>
      <Knob.Value />
    </Knob.Root>
  );
}
