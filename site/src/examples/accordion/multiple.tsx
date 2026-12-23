import { Accordion } from 'fader-ui';

export default function AccordionMultiple() {
  return (
    <Accordion.Root multiple defaultValue={['count-in', 'punch']} style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Accordion.Item value="count-in">
        <Accordion.Header>
          <Accordion.Trigger>Count-in</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <p style={{ margin: 0 }}>Two bars of click before the take starts.</p>
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="loop">
        <Accordion.Header>
          <Accordion.Trigger>Loop recording</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <p style={{ margin: 0 }}>Each pass over the loop becomes a new take.</p>
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="punch">
        <Accordion.Header>
          <Accordion.Trigger>Punch in</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <p style={{ margin: 0 }}>Recording starts and stops at the locators.</p>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}
