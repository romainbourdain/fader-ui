import { Knob } from 'fader-ui';

export default function KnobSizes() {
  return (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <Knob.Root size="sm" defaultValue={30}>
        <Knob.Dial />
        <Knob.Label>Tone</Knob.Label>
        <Knob.Value />
      </Knob.Root>
      <Knob.Root defaultValue={75}>
        <Knob.Dial />
        <Knob.Label>Speed</Knob.Label>
        <Knob.Value />
      </Knob.Root>
      <Knob.Root size="lg" defaultValue={60}>
        <Knob.Dial />
        <Knob.Label>Volume</Knob.Label>
        <Knob.Value />
      </Knob.Root>
    </div>
  );
}
