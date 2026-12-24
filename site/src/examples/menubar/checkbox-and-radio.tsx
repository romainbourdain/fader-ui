import { Menubar } from 'fader-ui';

export default function MenubarCheckboxAndRadio() {
  return (
    <Menubar.Root aria-label="Session">
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.Group>
            <Menubar.GroupLabel>Show</Menubar.GroupLabel>
            <Menubar.CheckboxItem defaultChecked>Meters</Menubar.CheckboxItem>
            <Menubar.CheckboxItem>Waveforms</Menubar.CheckboxItem>
            <Menubar.CheckboxItem defaultChecked>Grid</Menubar.CheckboxItem>
          </Menubar.Group>
          <Menubar.Separator />
          <Menubar.RadioGroup defaultValue="bars">
            <Menubar.GroupLabel>Time ruler</Menubar.GroupLabel>
            <Menubar.RadioItem value="bars">Bars and beats</Menubar.RadioItem>
            <Menubar.RadioItem value="seconds">Minutes and seconds</Menubar.RadioItem>
          </Menubar.RadioGroup>
        </Menubar.Popup>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Transport</Menubar.Trigger>
        <Menubar.Popup>
          <Menubar.CheckboxItem>Loop</Menubar.CheckboxItem>
          <Menubar.CheckboxItem defaultChecked>Metronome</Menubar.CheckboxItem>
        </Menubar.Popup>
      </Menubar.Menu>
    </Menubar.Root>
  );
}
