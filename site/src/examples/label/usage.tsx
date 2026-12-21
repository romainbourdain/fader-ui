import { Input, Label } from 'fader-ui';

export default function LabelUsage() {
  return (
    <>
      <Label htmlFor="tempo">Tempo</Label>
      <Input id="tempo" inputMode="numeric" />
    </>
  );
}
