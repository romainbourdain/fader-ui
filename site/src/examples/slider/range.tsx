import { Slider } from 'fader-ui';

export default function SliderRange() {
  return (
    <Slider.Root defaultValue={[20, 140]} max={200} formatValue={(value) => `${value} Hz`} style={{ inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Slider.Label>Band</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb index={0} getAriaLabel={() => 'Lowest frequency'} />
          <Slider.Thumb index={1} getAriaLabel={() => 'Highest frequency'} />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
