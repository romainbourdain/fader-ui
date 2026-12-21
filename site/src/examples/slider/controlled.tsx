import { Slider } from 'fader-ui';
import { useState } from 'react';

export default function SliderControlled() {
  const [volume, setVolume] = useState(40);
  return (
    <div style={{ display: 'grid', gap: '0.75rem', inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Slider.Root value={volume} onValueChange={(value) => setVolume(typeof value === 'number' ? value : (value[0] ?? 0))}>
        <Slider.Label>Volume</Slider.Label>
        <Slider.Value />
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      <span>{volume >= 80 ? 'Loud' : 'Comfortable'}</span>
    </div>
  );
}
