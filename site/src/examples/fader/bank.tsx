import { Fader } from 'fader-ui';

const channels = [80, 55, 65, 30, 90];

export default function FaderBank() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      {channels.map((value, i) => (
        <Fader.Root key={i} defaultValue={value}>
          <Fader.Control>
            <Fader.Scale />
            <Fader.Track>
              <Fader.Indicator />
              <Fader.Thumb />
            </Fader.Track>
          </Fader.Control>
          <Fader.Label>Ch {i + 1}</Fader.Label>
          <Fader.Value />
        </Fader.Root>
      ))}
    </div>
  );
}
