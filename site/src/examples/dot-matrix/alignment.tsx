import { DotMatrix } from 'fader-ui';

export default function DotMatrixAlignment() {
  return (
    <>
      <DotMatrix text="Start" />
      <DotMatrix text="Centre" align="center" />
      <DotMatrix text="End" align="end" />
    </>
  );
}
