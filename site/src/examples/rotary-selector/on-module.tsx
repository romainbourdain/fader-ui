import { Card, RotarySelector } from 'fader-ui';

export default function RotarySelectorOnModule() {
  return (
    <Card.Root variant="module" tone="teal">
      <Card.Header>
        <Card.Title>Oscillator</Card.Title>
      </Card.Header>
      <Card.Body>
        {/* The ticks, legends and label take the module's text roles. */}
        <RotarySelector
          label="Wave"
          positions={[
            { value: 'sine', legend: 'Sine' },
            { value: 'square', legend: 'Square' },
            { value: 'saw', legend: 'Saw' },
          ]}
          defaultValue="square"
        />
      </Card.Body>
    </Card.Root>
  );
}
