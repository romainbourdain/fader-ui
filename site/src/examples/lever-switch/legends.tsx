import { Label, LeverSwitch } from 'fader-ui';

const item = { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' } as const;

export default function LeverSwitchLegends() {
  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      <Label style={item}>
        <LeverSwitch checkedLegend="On" uncheckedLegend="Off" defaultChecked />
        Phantom power
      </Label>
      <Label style={item}>
        <LeverSwitch checkedLegend="Arm" uncheckedLegend="Safe" />
        Output
      </Label>
    </div>
  );
}
