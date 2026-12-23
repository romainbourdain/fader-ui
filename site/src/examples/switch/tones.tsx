import { Label, Switch } from 'fader-ui';

const tones = ['teal', 'coral', 'orange', 'lilac'] as const;

export default function SwitchTones() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      {tones.map((tone) => (
        <Label key={tone} style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
          <Switch tone={tone} defaultChecked />
          {tone[0]?.toUpperCase() + tone.slice(1)}
        </Label>
      ))}
    </div>
  );
}
