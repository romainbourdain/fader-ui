import { Toggle } from 'fader-ui';

export default function ToggleDisabled() {
  return (
    <>
      <Toggle disabled>Mute</Toggle>
      <Toggle disabled defaultPressed>
        Solo
      </Toggle>
    </>
  );
}
