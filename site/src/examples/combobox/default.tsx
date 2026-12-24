import { Combobox, Field } from 'fader-ui';

const presets = [
  { value: 'bass', label: 'Analog bass' },
  { value: 'bell', label: 'Bell pad' },
  { value: 'brass', label: 'Brass stab' },
  { value: 'choir', label: 'Choir' },
  { value: 'epiano', label: 'Electric piano' },
  { value: 'organ', label: 'Organ' },
  { value: 'strings', label: 'Strings' },
];

export default function ComboboxDefault() {
  return (
    <Field.Root style={{ inlineSize: '16rem' }}>
      <Field.Label>Preset</Field.Label>
      <Combobox.Root items={presets}>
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
