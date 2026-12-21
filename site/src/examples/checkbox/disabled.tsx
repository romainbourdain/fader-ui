import { Checkbox, Label } from 'fader-ui';

const item = { display: 'inline-flex', gap: '0.75rem', alignItems: 'center' } as const;

export default function CheckboxDisabled() {
  return (
    <>
      <Label style={item}>
        <Checkbox disabled />
        Off
      </Label>
      <Label style={item}>
        <Checkbox disabled defaultChecked />
        On
      </Label>
    </>
  );
}
