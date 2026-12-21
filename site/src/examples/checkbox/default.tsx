import { Checkbox, Label } from 'fader-ui';

export default function CheckboxDefault() {
  return (
    <Label style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
      <Checkbox />
      Click on every beat
    </Label>
  );
}
