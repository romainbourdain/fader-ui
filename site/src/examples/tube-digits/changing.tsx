import { useState } from 'react';
import { Button, Label, Switch, TubeDigits } from 'fader-ui';

export default function TubeDigitsChanging() {
  const [score, setScore] = useState(98);
  const [fade, setFade] = useState(true);
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <TubeDigits value={String(score % 1000).padStart(3, '0')} valueText={`Score ${score % 1000}`} announce="polite" fade={fade} label="Score" />
        <Button onClick={() => setScore((s) => s + 1)}>Add a point</Button>
        <Button onClick={() => setScore((s) => s + 25)}>Add 25</Button>
      </div>
      <Label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <Switch checked={fade} onCheckedChange={setFade} />
        Fading
      </Label>
    </div>
  );
}
