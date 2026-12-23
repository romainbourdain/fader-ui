import { Label, Radio, RadioGroup } from 'fader-ui';

export default function RadioGroupHorizontal() {
  return (
    <RadioGroup aria-label="Bit depth" orientation="horizontal" defaultValue="24">
      <Label>
        <Radio value="16" />
        16-bit
      </Label>
      <Label>
        <Radio value="24" />
        24-bit
      </Label>
      <Label>
        <Radio value="32" />
        32-bit float
      </Label>
    </RadioGroup>
  );
}
