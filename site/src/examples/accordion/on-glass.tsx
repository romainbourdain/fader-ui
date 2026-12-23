import { Accordion, Card } from 'fader-ui';

export default function AccordionOnGlass() {
  return (
    <Card.Root style={{ inlineSize: '26rem', maxInlineSize: '100%' }}>
      <Card.Header>
        <Card.Title>Track settings</Card.Title>
      </Card.Header>
      <Card.Body>
        <Accordion.Root>
          <Accordion.Item value="input">
            <Accordion.Header render={<h4 />}>
              <Accordion.Trigger>Input routing</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>
              <p style={{ margin: 0 }}>Choose which input feeds this track.</p>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="monitoring">
            <Accordion.Header render={<h4 />}>
              <Accordion.Trigger>Monitoring</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>
              <p style={{ margin: 0 }}>Hear the input while recording.</p>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion.Root>
      </Card.Body>
    </Card.Root>
  );
}
