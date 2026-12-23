import { Tabs } from 'fader-ui';

export default function TabsDisabled() {
  return (
    <Tabs.Root defaultValue="mixer">
      <Tabs.List aria-label="Session">
        <Tabs.Tab value="mixer">Mixer</Tabs.Tab>
        <Tabs.Tab value="effects" disabled>
          Effects
        </Tabs.Tab>
        <Tabs.Tab value="routing">Routing</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="mixer">
        <p style={{ margin: 0 }}>Eight channels, two buses and the master.</p>
      </Tabs.Panel>
      <Tabs.Panel value="routing">
        <p style={{ margin: 0 }}>Inputs 1 and 2 feed channel 1.</p>
      </Tabs.Panel>
    </Tabs.Root>
  );
}
