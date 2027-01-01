import { Field, OptionRow, Radio, RadioGroup } from 'fader-ui';

export default function OptionRowDefault() {
  return (
    <Field.Root style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Field.Label>Format</Field.Label>
      <RadioGroup defaultValue="flac">
        <OptionRow.Root>
          <Radio value="wav" />
          <OptionRow.Title>WAV, 24-bit</OptionRow.Title>
          <OptionRow.Description>Lossless and large. For mixing and for the archive.</OptionRow.Description>
        </OptionRow.Root>
        <OptionRow.Root>
          <Radio value="flac" />
          <OptionRow.Title>FLAC</OptionRow.Title>
          <OptionRow.Description>Lossless at about half the size. Keeps the track names and the cover.</OptionRow.Description>
        </OptionRow.Root>
        <OptionRow.Root>
          <Radio value="mp3" />
          <OptionRow.Title>MP3, 320 kbps</OptionRow.Title>
          <OptionRow.Description>Small. For sending a draft.</OptionRow.Description>
        </OptionRow.Root>
      </RadioGroup>
    </Field.Root>
  );
}
