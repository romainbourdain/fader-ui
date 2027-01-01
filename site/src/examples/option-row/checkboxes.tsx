import { Checkbox, Field, OptionRow } from 'fader-ui';

export default function OptionRowCheckboxes() {
  return (
    <div role="group" aria-label="Export options" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Field.Root name="stems">
        <OptionRow.Root>
          <Checkbox defaultChecked />
          <OptionRow.Title>Export the stems</OptionRow.Title>
          <OptionRow.Description>One file per bus, beside the mix.</OptionRow.Description>
        </OptionRow.Root>
      </Field.Root>
      <Field.Root name="normalise">
        <OptionRow.Root>
          <Checkbox defaultChecked />
          <OptionRow.Title>Normalise the level</OptionRow.Title>
          <OptionRow.Description>Brings the loudest peak to −1 dB.</OptionRow.Description>
        </OptionRow.Root>
      </Field.Root>
      <Field.Root name="tail">
        <OptionRow.Root>
          <Checkbox />
          <OptionRow.Title>Keep the reverb tail</OptionRow.Title>
          <OptionRow.Description>Adds two seconds after the last bar.</OptionRow.Description>
        </OptionRow.Root>
      </Field.Root>
    </div>
  );
}
