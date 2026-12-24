import { DirectionProvider, Slider } from 'fader-ui';

export default function DirectionNested() {
  return (
    <DirectionProvider direction="rtl">
      <div style={{ display: 'grid', gap: '1.5rem', inlineSize: '20rem', maxInlineSize: '100%' }}>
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
        <DirectionProvider direction="ltr">
          <Slider.Root defaultValue={30}>
            <Slider.Label>Position</Slider.Label>
            <Slider.Value />
            <Slider.Control>
              <Slider.Track>
                <Slider.Indicator />
                <Slider.Thumb />
              </Slider.Track>
            </Slider.Control>
          </Slider.Root>
        </DirectionProvider>
      </div>
    </DirectionProvider>
  );
}
