import { Label, Radio, RadioGroup } from 'fader-ui';

export default function RadioGroupDisabled() {
  return (
    <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
      <RadioGroup aria-label="Clock source" disabled defaultValue="internal">
        <Label>
          <Radio value="internal" />
          Internal
        </Label>
        <Label>
          <Radio value="external" />
          External
        </Label>
      </RadioGroup>
      <RadioGroup aria-label="Sample rate" defaultValue="48000">
        <Label>
          <Radio value="48000" />
          48 kHz
        </Label>
        <Label>
          <Radio value="192000" disabled />
          192 kHz (not supported by this interface)
        </Label>
      </RadioGroup>
    </div>
  );
}
