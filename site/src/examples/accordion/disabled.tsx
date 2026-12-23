import { Accordion } from 'fader-ui';

export default function AccordionDisabled() {
  return (
    <Accordion.Root defaultValue={['tempo']} style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Accordion.Item value="tempo">
        <Accordion.Header>
          <Accordion.Trigger>Tempo map</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <p style={{ margin: 0 }}>The session runs at 124 BPM, with no tempo changes.</p>
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="sync" disabled>
        <Accordion.Header>
          <Accordion.Trigger>External sync (no device connected)</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <p style={{ margin: 0 }}>Follow the clock of another device.</p>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}
