import { Knob } from 'fader-ui';

export default function KnobDisabled() {
  return (
    <Knob.Root defaultValue={60} disabled>
      <Knob.Dial />
      <Knob.Label>Volume</Knob.Label>
      <Knob.Value />
    </Knob.Root>
  );
}
