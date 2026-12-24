import { Combobox } from 'fader-ui';

const presets = ['Analog bass', 'Electric piano', 'Strings'];
const sizes = ['sm', 'md', 'lg'] as const;

export default function ComboboxSizes() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', inlineSize: '16rem' }}>
      {sizes.map((size) => (
        <Combobox.Root key={size} items={presets} defaultValue="Electric piano">
          <Combobox.InputGroup size={size}>
            <Combobox.Input aria-label={`Preset, ${size}`} />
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
      ))}
    </div>
  );
}
