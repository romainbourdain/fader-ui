import { Field, OptionRow, Radio, RadioGroup } from 'fader-ui';

export default function OptionRowDisabled() {
  return (
    <Field.Root style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Field.Label>Format</Field.Label>
      <RadioGroup defaultValue="wav">
        <OptionRow.Root disabled>
          <Radio value="wav" />
          <OptionRow.Title>WAV, 24-bit</OptionRow.Title>
          <OptionRow.Description>The session is locked to this format.</OptionRow.Description>
        </OptionRow.Root>
        <OptionRow.Root disabled>
          <Radio value="flac" />
          <OptionRow.Title>FLAC</OptionRow.Title>
          <OptionRow.Description>Lossless at about half the size.</OptionRow.Description>
        </OptionRow.Root>
      </RadioGroup>
    </Field.Root>
  );
}
