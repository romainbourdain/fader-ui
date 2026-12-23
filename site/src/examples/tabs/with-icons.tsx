import { Tabs } from 'fader-ui';

const Dot = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="7" />
    <circle cx="12" cy="12" r="2" fill="currentColor" />
  </svg>
);
const Bands = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 4v16M12 4v16M18 4v16M4 15h4M10 8h4M16 12h4" />
  </svg>
);

export default function TabsWithIcons() {
  return (
    <Tabs.Root defaultValue="eq">
      <Tabs.List aria-label="Channel">
        <Tabs.Tab value="input">
          <Dot />
          Input
        </Tabs.Tab>
        <Tabs.Tab value="eq">
          <Bands />
          EQ
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="input">
        <p style={{ margin: 0 }}>Gain, phase and the high-pass filter.</p>
      </Tabs.Panel>
      <Tabs.Panel value="eq">
        <p style={{ margin: 0 }}>Four bands, each with its own gain, frequency and width.</p>
      </Tabs.Panel>
    </Tabs.Root>
  );
}
