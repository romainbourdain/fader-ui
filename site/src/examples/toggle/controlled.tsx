import { Toggle } from 'fader-ui';
import { useState } from 'react';

export default function ToggleControlled() {
  const [loop, setLoop] = useState(false);
  return (
    <>
      <Toggle pressed={loop} onPressedChange={setLoop}>
        Loop
      </Toggle>
      <span>{loop ? 'Looping' : 'Not looping'}</span>
    </>
  );
}
