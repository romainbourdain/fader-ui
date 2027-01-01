import { Field, OptionRow, Radio, RadioGroup } from 'fader-ui';

export default function OptionRowUsage() {
  return (
    <Field.Root>
      <Field.Label>Format</Field.Label>
      <RadioGroup defaultValue="flac" onValueChange={(value) => console.log(value)}>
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
    </Field.Root>
  );
}
