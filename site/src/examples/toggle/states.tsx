import { Toggle } from 'fader-ui';

export default function ToggleStates() {
  return (
    <>
      <Toggle>Mute</Toggle>
      <Toggle defaultPressed>Solo</Toggle>
    </>
  );
}
