import { useState } from 'react';
import { Button, FlipClock, Label, Switch } from 'fader-ui';

export default function FlipClockChanging() {
  const [score, setScore] = useState(98);
  const [flip, setFlip] = useState(true);
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <FlipClock value={String(score % 1000).padStart(3, '0')} valueText={`Score ${score % 1000}`} announce="polite" flip={flip} label="Score" />
        <Button onClick={() => setScore((s) => s + 1)}>Add a point</Button>
        <Button onClick={() => setScore((s) => s + 25)}>Add 25</Button>
      </div>
      <Label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <Switch checked={flip} onCheckedChange={setFlip} />
        Flipping
      </Label>
    </div>
  );
}
