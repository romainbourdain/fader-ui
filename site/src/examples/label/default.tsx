import { Input, Label } from 'fader-ui';

export default function LabelDefault() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Label htmlFor="label-default-name">Track name</Label>
      <Input id="label-default-name" defaultValue="Bass take 3" />
    </div>
  );
}
