import { Fader } from 'fader-ui';

export default function FaderScales() {
  return (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <Fader.Root defaultValue={50}>
        <Fader.Control>
          <Fader.Scale majorTicks={3} minorTicks={1} />
          <Fader.Track>
            <Fader.Indicator />
            <Fader.Thumb />
          </Fader.Track>
        </Fader.Control>
        <Fader.Label>Sparse</Fader.Label>
      </Fader.Root>
      <Fader.Root defaultValue={50}>
        <Fader.Control>
          <Fader.Track>
            <Fader.Indicator />
            <Fader.Thumb />
          </Fader.Track>
        </Fader.Control>
        <Fader.Label>No scale</Fader.Label>
      </Fader.Root>
    </div>
  );
}
