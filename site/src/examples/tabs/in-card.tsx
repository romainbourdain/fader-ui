import { Card, Tabs } from 'fader-ui';

export default function TabsInCard() {
  return (
    <Card.Root style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Card.Header>
        <Card.Title>Session</Card.Title>
      </Card.Header>
      <Card.Body>
        <Tabs.Root defaultValue="mixer">
          <Tabs.List aria-label="Session">
            <Tabs.Tab value="mixer">Mixer</Tabs.Tab>
            <Tabs.Tab value="effects">Effects</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="mixer">
            <p style={{ margin: 0 }}>Eight channels, two buses and the master.</p>
          </Tabs.Panel>
          <Tabs.Panel value="effects">
            <p style={{ margin: 0 }}>Reverb on bus A, a tape delay on bus B.</p>
          </Tabs.Panel>
        </Tabs.Root>
      </Card.Body>
    </Card.Root>
  );
}
