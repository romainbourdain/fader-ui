import { Slider } from 'fader-ui';

const tones = ['teal', 'coral', 'orange', 'lilac'] as const;

export default function SliderTones() {
  return (
    <div style={{ display: 'grid', gap: '1rem', inlineSize: '20rem', maxInlineSize: '100%' }}>
      {tones.map((tone, i) => (
        <Slider.Root key={tone} tone={tone} defaultValue={30 + i * 15}>
          <Slider.Label>{tone[0]?.toUpperCase() + tone.slice(1)}</Slider.Label>
          <Slider.Value />
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      ))}
    </div>
  );
}
