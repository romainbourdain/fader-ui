import { TubeDigits } from 'fader-ui';

export default function TubeDigitsCharacters() {
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <TubeDigits value="98.6" valueText="98.6 megahertz" label="Frequency" />
      <TubeDigits value="07:59" label="Time" />
      <TubeDigits value="-12" valueText="minus 12 degrees" label="Temperature" />
      <TubeDigits value=" 7" label="Track" />
    </div>
  );
}
