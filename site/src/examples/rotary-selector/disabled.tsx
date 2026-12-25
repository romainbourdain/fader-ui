import { RotarySelector } from 'fader-ui';

export default function RotarySelectorDisabled() {
  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <RotarySelector
        label="Range"
        positions={[
          { value: 'x1', legend: '×1' },
          { value: 'x10', legend: '×10', disabled: true },
          { value: 'x100', legend: '×100' },
        ]}
      />
      <RotarySelector
        label="Disabled"
        disabled
        positions={[
          { value: 'off', legend: 'Off' },
          { value: 'on', legend: 'On' },
        ]}
      />
      <RotarySelector
        label="Read-only"
        readOnly
        defaultValue="on"
        positions={[
          { value: 'off', legend: 'Off' },
          { value: 'on', legend: 'On' },
        ]}
      />
    </div>
  );
}
