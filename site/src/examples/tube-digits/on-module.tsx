import { Card, Led, TubeDigits } from 'fader-ui';

export default function TubeDigitsOnModule() {
  return (
    <Card.Root variant="module" tone="teal" style={{ inlineSize: '16rem' }}>
      <Card.Header>
        <Card.Title id="tuner-frequency-title">Tuner</Card.Title>
        <Card.Aside>
          <Led lit tone="success" label="Signal: locked" />
        </Card.Aside>
      </Card.Header>
      <Card.Body>
        <TubeDigits value="98.6" valueText="98.6 megahertz" aria-labelledby="tuner-frequency-title" style={{ fontSize: '2rem' }} />
      </Card.Body>
      <Card.Footer>
        <Card.Description>MHz</Card.Description>
      </Card.Footer>
    </Card.Root>
  );
}
