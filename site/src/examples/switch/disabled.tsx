import { Label, Switch } from 'fader-ui';

const item = { display: 'inline-flex', gap: '0.75rem', alignItems: 'center' } as const;

export default function SwitchDisabled() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      <Label style={item}>
        <Switch disabled />
        Disabled
      </Label>
      <Label style={item}>
        <Switch readOnly defaultChecked />
        Read-only
      </Label>
    </div>
  );
}
