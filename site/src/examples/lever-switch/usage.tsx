import { Label, LeverSwitch } from 'fader-ui';

export default function LeverSwitchUsage() {
  return (
    <Label style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <LeverSwitch onCheckedChange={(checked) => console.log(checked)} />
      Power
    </Label>
  );
}
