import { Fader } from 'fader-ui';

const tones = ['teal', 'coral', 'orange', 'lilac'] as const;

export default function FaderTones() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      {tones.map((tone) => (
        <Fader.Root key={tone} tone={tone} defaultValue={60}>
          <Fader.Control>
            <Fader.Scale />
            <Fader.Track>
              <Fader.Indicator />
              <Fader.Thumb />
            </Fader.Track>
          </Fader.Control>
          <Fader.Label>{tone[0]?.toUpperCase() + tone.slice(1)}</Fader.Label>
        </Fader.Root>
      ))}
    </div>
  );
}
