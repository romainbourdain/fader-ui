import { Combobox, Field } from 'fader-ui';

const presets = ['Analog bass', 'Electric piano', 'Strings'];

export default function ComboboxDisabled() {
  return (
    <div style={{ display: 'grid', gap: '1rem', inlineSize: '16rem' }}>
      <Field.Root disabled>
        <Field.Label>Preset</Field.Label>
        <Combobox.Root items={presets} defaultValue="Strings">
          <Combobox.InputGroup>
            <Combobox.Input />
            <Combobox.Clear />
            <Combobox.Trigger />
          </Combobox.InputGroup>
        </Combobox.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>Preset (read-only)</Field.Label>
        <Combobox.Root items={presets} defaultValue="Strings" readOnly>
          <Combobox.InputGroup>
            <Combobox.Input />
            <Combobox.Clear />
            <Combobox.Trigger />
          </Combobox.InputGroup>
          <Combobox.Popup>
            <Combobox.List>
              {(preset: string) => (
                <Combobox.Item key={preset} value={preset}>
                  {preset}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Root>
      </Field.Root>
    </div>
  );
}
