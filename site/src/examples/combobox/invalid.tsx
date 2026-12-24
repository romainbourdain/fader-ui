import { Combobox, Field } from 'fader-ui';

const presets = ['Analog bass', 'Electric piano', 'Strings'];

export default function ComboboxInvalid() {
  return (
    <Field.Root invalid style={{ inlineSize: '16rem' }}>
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
            {(preset: string) => (
              <Combobox.Item key={preset} value={preset}>
                {preset}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Popup>
      </Combobox.Root>
      <Field.Error match>Choose a preset for this track.</Field.Error>
    </Field.Root>
  );
}
