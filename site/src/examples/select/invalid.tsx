import { Field, Select } from 'fader-ui';

const outputs = [
  { value: 'main', label: 'Main out 1–2' },
  { value: 'phones', label: 'Headphones' },
];

export default function SelectInvalid() {
  return (
    <Field.Root invalid style={{ inlineSize: '16rem' }}>
      <Select.Root items={outputs}>
        <Select.Label>Output</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose an output" />
          <Select.Icon />
        </Select.Trigger>
        <Select.Popup>
          {outputs.map((output) => (
            <Select.Item key={output.value} value={output.value}>
              {output.label}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
      <Field.Error match>Choose where the mix plays.</Field.Error>
    </Field.Root>
  );
}
