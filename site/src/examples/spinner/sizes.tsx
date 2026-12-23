import { Spinner } from 'fader-ui';

export default function SpinnerSizes() {
  return (
    <>
      <span style={{ fontSize: '1rem', display: 'flex' }}>
        <Spinner />
      </span>
      <span style={{ fontSize: '1.5rem', display: 'flex' }}>
        <Spinner />
      </span>
      <span style={{ fontSize: '2.5rem', display: 'flex' }}>
        <Spinner />
      </span>
    </>
  );
}
