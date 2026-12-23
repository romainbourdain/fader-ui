import { useState } from 'react';
import { Button, DotMatrix } from 'fader-ui';

export default function DotMatrixScrolling() {
  const [playing, setPlaying] = useState(true);
  return (
    <>
      <DotMatrix text="Now playing: side B, track 4" scroll loop playing={playing} />
      <Button onClick={() => setPlaying((current) => !current)}>{playing ? 'Pause' : 'Play'}</Button>
    </>
  );
}
