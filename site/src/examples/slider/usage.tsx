import { Slider } from 'fader-ui';

export default function SliderUsage() {
  return (
    <Slider.Root defaultValue={60} onValueChange={(value) => console.log(value)}>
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
