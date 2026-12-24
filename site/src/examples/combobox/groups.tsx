import { Combobox, Field } from 'fader-ui';

interface Preset {
  value: string;
  label: string;
}

const groups: { value: string; items: Preset[] }[] = [
  {
    value: 'Keys',
    items: [
      { value: 'epiano', label: 'Electric piano' },
      { value: 'organ', label: 'Organ' },
      { value: 'clav', label: 'Clavinet' },
    ],
  },
  {
    value: 'Pads',
    items: [
      { value: 'bell', label: 'Bell pad' },
      { value: 'choir', label: 'Choir' },
      { value: 'glass', label: 'Glass pad' },
    ],
  },
];

export default function ComboboxGroups() {
  return (
    <Field.Root style={{ inlineSize: '16rem' }}>
      <Field.Label>Preset</Field.Label>
      <Combobox.Root items={groups}>
        <Combobox.InputGroup>
          <Combobox.Input placeholder="Search presets" />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.InputGroup>
        <Combobox.Popup>
          <Combobox.Empty>No preset matches.</Combobox.Empty>
          <Combobox.List>
            {(group: (typeof groups)[number]) => (
              <Combobox.Group key={group.value} items={group.items}>
                <Combobox.GroupLabel>{group.value}</Combobox.GroupLabel>
                <Combobox.Collection>
                  {(preset: Preset) => (
                    <Combobox.Item key={preset.value} value={preset}>
                      {preset.label}
                    </Combobox.Item>
                  )}
                </Combobox.Collection>
              </Combobox.Group>
            )}
          </Combobox.List>
        </Combobox.Popup>
      </Combobox.Root>
    </Field.Root>
  );
}
