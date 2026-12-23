import { Accordion } from 'fader-ui';

const sections = [
  { value: 'input', title: 'Input routing', body: 'Choose which input feeds this track. Mono inputs are panned to the centre until you move the pan knob.' },
  { value: 'monitoring', title: 'Monitoring', body: 'Hear the input while recording. Turn it off when your interface already monitors without latency.' },
  { value: 'metronome', title: 'Metronome', body: 'The click plays on the cue mix only, so it never ends up in the recording.' },
];

export default function AccordionDefault() {
  return (
    <Accordion.Root defaultValue={['input']} style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      {sections.map((section) => (
        <Accordion.Item key={section.value} value={section.value}>
          <Accordion.Header>
            <Accordion.Trigger>{section.title}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>
            <p style={{ margin: 0 }}>{section.body}</p>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
