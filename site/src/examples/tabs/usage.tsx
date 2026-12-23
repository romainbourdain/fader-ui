import { Tabs } from 'fader-ui';

export default function TabsUsage() {
  return (
    <Tabs.Root defaultValue="mixer" onValueChange={(value) => console.log(value)}>
      <Tabs.List aria-label="Session">
        <Tabs.Tab value="mixer">Mixer</Tabs.Tab>
        <Tabs.Tab value="effects">Effects</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="mixer">Eight channels, two buses and the master.</Tabs.Panel>
      <Tabs.Panel value="effects">Reverb on bus A, a tape delay on bus B.</Tabs.Panel>
    </Tabs.Root>
  );
}
