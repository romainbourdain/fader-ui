import { useState } from 'react';
import { Button, DotMatrix, type DotMatrixFrame } from 'fader-ui';

const open = [
  '..yyyyyy..',
  '.y......y.',
  'y..y..y..y',
  'y..y..y..y',
  'y........y',
  'y.l....l.y',
  '.y..ll..y.',
  '..yyyyyy..',
];
const closed = open.map((row, i) => (i === 2 ? 'y........y' : row));

// The face holds, blinks, and ends on the open face.
const frames: DotMatrixFrame[] = [
  { bitmap: open, duration: 1800 },
  { bitmap: closed, duration: 140 },
  { bitmap: open },
];

export default function DotMatrixAnimation() {
  const [playing, setPlaying] = useState(true);
  return (
    <>
      <DotMatrix columns={14} rows={12} frames={frames} loop playing={playing} aria-label="Smiling face, blinking" />
      <Button onClick={() => setPlaying((current) => !current)}>{playing ? 'Pause' : 'Play'}</Button>
    </>
  );
}
