import { NativeSelect } from 'fader-ui';

export default function NativeSelectDefault() {
  return (
    <NativeSelect aria-label="Sample rate" defaultValue="48000" style={{ inlineSize: '16rem' }}>
      <option value="44100">44.1 kHz</option>
      <option value="48000">48 kHz</option>
      <option value="96000">96 kHz</option>
    </NativeSelect>
  );
}
