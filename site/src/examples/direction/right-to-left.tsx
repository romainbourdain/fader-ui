import { DirectionProvider, Label, Slider, Switch, Tabs } from 'fader-ui';

export default function DirectionRightToLeft() {
  return (
    <DirectionProvider direction="rtl">
      <div style={{ display: 'grid', gap: '1.5rem', inlineSize: '20rem', maxInlineSize: '100%' }}>
        <Tabs.Root defaultValue="mixer">
          <Tabs.List aria-label="Views">
            <Tabs.Tab value="mixer">Mixer</Tabs.Tab>
            <Tabs.Tab value="effects">Effects</Tabs.Tab>
            <Tabs.Tab value="routing">Routing</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
        <Slider.Root defaultValue={30}>
          <Slider.Label>Volume</Slider.Label>
          <Slider.Value />
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
        <Label style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
          <Switch defaultChecked />
          Auto-save
        </Label>
      </div>
    </DirectionProvider>
  );
}
