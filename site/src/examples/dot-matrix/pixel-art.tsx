import { DotMatrix } from 'fader-ui';

// One string per row: `.` unlit, `y` yellow, `o` orange, `l` lilac.
const heart = [
  '.ll...ll.',
  'llll.llll',
  'lllllllll',
  'lllllllll',
  '.lllllll.',
  '..lllll..',
  '...lll...',
  '....l....',
];

const chart = [
  '..........................ooo..',
  '..............yyy.........ooo..',
  '..yyy.........yyy...yyy...ooo..',
  '..yyy...yyy...yyy...yyy...ooo..',
  '..yyy...yyy...yyy...yyy...ooo..',
  '...............................',
  'yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy',
];

export default function DotMatrixPixelArt() {
  return (
    <>
      <DotMatrix columns={13} rows={11} bitmap={heart} aria-label="Heart" />
      <DotMatrix columns={35} rows={11} bitmap={chart} aria-label="Bar chart: five days, today the highest" />
    </>
  );
}
