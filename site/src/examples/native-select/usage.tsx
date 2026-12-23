import { NativeSelect } from 'fader-ui';

export default function NativeSelectUsage() {
  return (
    <NativeSelect aria-label="Sample rate" defaultValue="48000" onValueChange={(value) => console.log(value)}>
      <option value="44100">44.1 kHz</option>
      <option value="48000">48 kHz</option>
    </NativeSelect>
  );
}
