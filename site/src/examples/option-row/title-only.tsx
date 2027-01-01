import { Field, OptionRow, Radio, RadioGroup } from 'fader-ui';

export default function OptionRowTitleOnly() {
  return (
    <Field.Root style={{ inlineSize: '16rem', maxInlineSize: '100%' }}>
      <Field.Label>Sample rate</Field.Label>
      <RadioGroup defaultValue="48000">
        <OptionRow.Root>
          <Radio value="44100" />
          <OptionRow.Title>44.1 kHz</OptionRow.Title>
        </OptionRow.Root>
        <OptionRow.Root>
          <Radio value="48000" />
          <OptionRow.Title>48 kHz</OptionRow.Title>
        </OptionRow.Root>
        <OptionRow.Root>
          <Radio value="96000" />
          <OptionRow.Title>96 kHz</OptionRow.Title>
        </OptionRow.Root>
      </RadioGroup>
    </Field.Root>
  );
}
