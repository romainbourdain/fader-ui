import { Accordion } from 'fader-ui';

export default function AccordionUsage() {
  return (
    <Accordion.Root defaultValue={['input']} onValueChange={(open) => console.log(open)}>
      <Accordion.Item value="input">
        <Accordion.Header>
          <Accordion.Trigger>Input routing</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>Choose which input feeds this track.</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="monitoring">
        <Accordion.Header>
          <Accordion.Trigger>Monitoring</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>Hear the input while recording.</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}
