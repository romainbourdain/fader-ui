import { Field, OptionRow, Radio, RadioGroup } from 'fader-ui';

export default function OptionRowInvalid() {
  return (
    <Field.Root invalid style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Field.Label>Bounce format</Field.Label>
      <RadioGroup>
        <OptionRow.Root>
          <Radio value="wav" />
          <OptionRow.Title>WAV, 24-bit</OptionRow.Title>
          <OptionRow.Description>Lossless and large.</OptionRow.Description>
        </OptionRow.Root>
        <OptionRow.Root>
          <Radio value="flac" />
          <OptionRow.Title>FLAC</OptionRow.Title>
          <OptionRow.Description>Lossless at about half the size.</OptionRow.Description>
        </OptionRow.Root>
      </RadioGroup>
      <Field.Error match>Pick a format before bouncing.</Field.Error>
    </Field.Root>
  );
}
