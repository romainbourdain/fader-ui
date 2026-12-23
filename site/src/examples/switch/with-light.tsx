import { Label, Switch } from 'fader-ui';

const item = { display: 'inline-flex', gap: '0.75rem', alignItems: 'center' } as const;

export default function SwitchWithLight() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      <Label style={item}>
        <Switch light />
        Monitor
      </Label>
      <Label style={item}>
        <Switch light defaultChecked />
        Monitor
      </Label>
    </div>
  );
}
