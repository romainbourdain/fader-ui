import { Field, NativeSelect } from 'fader-ui';

export default function NativeSelectInvalid() {
  return (
    <Field.Root invalid style={{ inlineSize: '16rem' }}>
      <Field.Label>Output</Field.Label>
      <NativeSelect defaultValue="">
        <option value="" disabled>
          Choose an output
        </option>
        <option value="main">Main out 1–2</option>
        <option value="phones">Headphones</option>
      </NativeSelect>
      <Field.Error match>Choose where the mix plays.</Field.Error>
    </Field.Root>
  );
}
