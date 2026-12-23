import { DotMatrix } from 'fader-ui';

export default function DotMatrixLines() {
  return (
    <>
      <DotMatrix rows={21} text={'Track 04\n03:27'} />
      <DotMatrix text="Overflowing text" />
    </>
  );
}
