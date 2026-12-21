import { Slider } from 'fader-ui';

export default function SliderFormatted() {
  return (
    <Slider.Root min={-60} max={6} defaultValue={-12} formatValue={(value) => `${value} dB`} style={{ inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Slider.Label>Send level</Slider.Label>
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
