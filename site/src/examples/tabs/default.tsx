import { Tabs } from 'fader-ui';

const sections = [
  { value: 'mixer', label: 'Mixer', body: 'Eight channels, two buses and the master.' },
  { value: 'effects', label: 'Effects', body: 'Reverb on bus A, a tape delay on bus B.' },
  { value: 'routing', label: 'Routing', body: 'Inputs 1 and 2 feed channel 1; the click goes to the cue mix.' },
];

export default function TabsDefault() {
  return (
    <Tabs.Root defaultValue="mixer">
      <Tabs.List aria-label="Session">
        {sections.map((section) => (
          <Tabs.Tab key={section.value} value={section.value}>
            {section.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {sections.map((section) => (
        <Tabs.Panel key={section.value} value={section.value}>
          <p style={{ margin: 0 }}>{section.body}</p>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
