import { Label, LeverSwitch } from 'fader-ui';

const item = { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' } as const;

export default function LeverSwitchStates() {
  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      <Label style={item}>
        <LeverSwitch />
        Off
      </Label>
      <Label style={item}>
        <LeverSwitch defaultChecked />
        On
      </Label>
    </div>
  );
}
