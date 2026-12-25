import { Card, Gauge, Knob } from 'fader-ui';

export default function GaugeOnModule() {
  return (
    <Card.Root variant="module" tone="teal">
      <Card.Body>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Gauge value={68} warning={75} danger={90} unit="%" label="Drive" showValue />
          <Knob.Root defaultValue={40}>
            <Knob.Dial />
            <Knob.Label>Gain</Knob.Label>
          </Knob.Root>
        </div>
      </Card.Body>
    </Card.Root>
  );
}
