import { Label, Radio, RadioGroup } from 'fader-ui';

export default function RadioGroupUsage() {
  return (
    <RadioGroup aria-label="Sample rate" defaultValue="48000" onValueChange={(value) => console.log(value)}>
      <Label>
        <Radio value="44100" />
        44.1 kHz
      </Label>
      <Label>
        <Radio value="48000" />
        48 kHz
      </Label>
    </RadioGroup>
  );
}
