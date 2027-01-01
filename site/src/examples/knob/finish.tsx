import { Knob } from 'fader-ui';

export default function KnobFinish() {
  return (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <Knob.Root defaultValue={40}>
        <Knob.Dial />
        <Knob.Label>Aluminium</Knob.Label>
      </Knob.Root>
      <Knob.Root finish="dark" defaultValue={70}>
        <Knob.Dial />
        <Knob.Label>Dark</Knob.Label>
      </Knob.Root>
    </div>
  );
}
