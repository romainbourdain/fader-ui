import { Field, Select } from 'fader-ui';

const sources = [
  { value: 'internal', label: 'Internal' },
  { value: 'external', label: 'External' },
];

export default function SelectDisabled() {
  return (
    <div style={{ display: 'grid', gap: '1rem', inlineSize: '16rem' }}>
      <Field.Root disabled>
        <Select.Root items={sources} defaultValue="internal">
          <Select.Label>Clock source</Select.Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Popup>
            {sources.map((source) => (
              <Select.Item key={source.value} value={source.value}>
                {source.label}
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Root>
      </Field.Root>
      <Field.Root>
        <Select.Root items={sources} defaultValue="external" readOnly>
          <Select.Label>Clock source (read-only)</Select.Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Popup>
            {sources.map((source) => (
              <Select.Item key={source.value} value={source.value}>
                {source.label}
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Root>
      </Field.Root>
    </div>
  );
}
