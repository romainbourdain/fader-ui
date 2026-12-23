import { Fader } from 'fader-ui';

export default function FaderSizes() {
  return (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <Fader.Root size="sm" defaultValue={60}>
        <Fader.Control>
          <Fader.Scale />
          <Fader.Track>
            <Fader.Indicator />
            <Fader.Thumb />
          </Fader.Track>
        </Fader.Control>
        <Fader.Label>Small</Fader.Label>
      </Fader.Root>
      <Fader.Root defaultValue={60}>
        <Fader.Control>
          <Fader.Scale />
          <Fader.Track>
            <Fader.Indicator />
            <Fader.Thumb />
          </Fader.Track>
        </Fader.Control>
        <Fader.Label>Medium</Fader.Label>
      </Fader.Root>
    </div>
  );
}
