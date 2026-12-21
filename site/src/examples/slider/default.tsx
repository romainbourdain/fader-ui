import { Slider } from 'fader-ui';

export default function SliderDefault() {
  return (
    <Slider.Root defaultValue={60} style={{ inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Slider.Label>Volume</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
