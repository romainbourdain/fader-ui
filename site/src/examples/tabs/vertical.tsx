import { Tabs } from 'fader-ui';

// A panel starts at the top of the list. This moves a line of text down onto the first tab's label.
const text = { margin: 0, paddingBlockStart: 'calc((var(--fader-control-block-size-md) - 1lh) / 2)' };

export default function TabsVertical() {
  return (
    <Tabs.Root orientation="vertical" defaultValue="effects">
      <Tabs.List aria-label="Session">
        <Tabs.Tab value="mixer">Mixer</Tabs.Tab>
        <Tabs.Tab value="effects">Effects</Tabs.Tab>
        <Tabs.Tab value="routing">Routing</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="mixer">
        <p style={text}>Eight channels, two buses and the master.</p>
      </Tabs.Panel>
      <Tabs.Panel value="effects">
        <p style={text}>Reverb on bus A, a tape delay on bus B.</p>
      </Tabs.Panel>
      <Tabs.Panel value="routing">
        <p style={text}>Inputs 1 and 2 feed channel 1.</p>
      </Tabs.Panel>
    </Tabs.Root>
  );
}
