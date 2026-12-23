import { Checkbox, Label } from 'fader-ui';

const item = { display: 'inline-flex', gap: '0.75rem', alignItems: 'center' } as const;

export default function CheckboxStates() {
  return (
    <>
      <Label style={item}>
        <Checkbox />
        Off
      </Label>
      <Label style={item}>
        <Checkbox defaultChecked />
        On
      </Label>
      <Label style={item}>
        <Checkbox indeterminate />
        Some
      </Label>
    </>
  );
}
