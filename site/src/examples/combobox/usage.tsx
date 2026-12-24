import { Combobox, Field } from 'fader-ui';

const presets = [
  { value: 'bass', label: 'Analog bass' },
  { value: 'epiano', label: 'Electric piano' },
  { value: 'strings', label: 'Strings' },
];

export default function ComboboxUsage() {
  return (
    <Field.Root>
      <Field.Label>Preset</Field.Label>
      <Combobox.Root items={presets} onValueChange={(preset) => console.log(preset)}>
        <Combobox.InputGroup>
          <Combobox.Input placeholder="Search presets" />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.InputGroup>
        <Combobox.Popup>
          <Combobox.Empty>No preset matches.</Combobox.Empty>
          <Combobox.List>
            {(preset: (typeof presets)[number]) => (
              <Combobox.Item key={preset.value} value={preset}>
                {preset.label}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Popup>
      </Combobox.Root>
    </Field.Root>
  );
}
