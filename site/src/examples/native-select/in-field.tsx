import { Field, NativeSelect } from 'fader-ui';

export default function NativeSelectInField() {
  return (
    <Field.Root style={{ inlineSize: '16rem' }}>
      <Field.Label>Sample rate</Field.Label>
      <NativeSelect defaultValue="48000">
        <option value="44100">44.1 kHz</option>
        <option value="48000">48 kHz</option>
        <option value="96000">96 kHz</option>
      </NativeSelect>
      <Field.Description>Applies to new recordings.</Field.Description>
    </Field.Root>
  );
}
