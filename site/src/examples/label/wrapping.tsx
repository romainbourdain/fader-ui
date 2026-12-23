import { Checkbox, Label } from 'fader-ui';

export default function LabelWrapping() {
  return (
    <Label style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
      <Checkbox defaultChecked />
      Click on every beat
    </Label>
  );
}
