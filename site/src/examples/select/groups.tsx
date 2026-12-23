import { Select } from 'fader-ui';

const outputs = { main: 'Main out 1–2', phones: 'Headphones', 'bus-a': 'Bus A', 'bus-b': 'Bus B', none: 'No output' };

export default function SelectGroups() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', inlineSize: '16rem' }}>
      <Select.Root items={outputs} defaultValue="bus-a">
        <Select.Label>Send to</Select.Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Popup>
          <Select.Group>
            <Select.GroupLabel>Outputs</Select.GroupLabel>
            <Select.Item value="main">Main out 1–2</Select.Item>
            <Select.Item value="phones">Headphones</Select.Item>
          </Select.Group>
          <Select.Group>
            <Select.GroupLabel>Buses</Select.GroupLabel>
            <Select.Item value="bus-a">Bus A</Select.Item>
            <Select.Item value="bus-b">Bus B</Select.Item>
          </Select.Group>
          <Select.Separator />
          <Select.Item value="none" disabled>
            No output
          </Select.Item>
        </Select.Popup>
      </Select.Root>
    </div>
  );
}
