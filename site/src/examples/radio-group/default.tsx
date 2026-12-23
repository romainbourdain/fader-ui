import { Label, Radio, RadioGroup } from 'fader-ui';

export default function RadioGroupDefault() {
  return (
    <RadioGroup aria-label="Sample rate" defaultValue="48000">
      <Label>
        <Radio value="44100" />
        44.1 kHz
      </Label>
      <Label>
        <Radio value="48000" />
        48 kHz
      </Label>
      <Label>
        <Radio value="96000" />
        96 kHz
      </Label>
    </RadioGroup>
  );
}
