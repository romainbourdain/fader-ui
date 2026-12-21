import { Label, Switch } from 'fader-ui';

export default function SwitchUsage() {
  return (
    <Label style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
      <Switch onCheckedChange={(checked) => console.log(checked)} />
      Auto-save
    </Label>
  );
}
