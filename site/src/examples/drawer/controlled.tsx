import { Button, Drawer, Field, Input } from 'fader-ui';
import { useState } from 'react';

export default function DrawerControlled() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Bass take 3');
  const [draft, setDraft] = useState(name);
  const save = () => {
    setName(draft);
    // Save, then close the drawer yourself.
    setOpen(false);
  };
  return (
    <div style={{ display: 'grid', gap: '0.75rem', justifyItems: 'center' }}>
      <Drawer.Root
        swipeDirection="right"
        open={open}
        onOpenChange={(next) => {
          if (next) setDraft(name);
          setOpen(next);
        }}
      >
        <Drawer.Trigger render={<Button />}>Track settings</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop />
          <Drawer.Popup>
            <Drawer.Title>Track settings</Drawer.Title>
            <Drawer.Description>Changes apply to the selected track.</Drawer.Description>
            <Field.Root>
              <Field.Label>Track name</Field.Label>
              <Input value={draft} onValueChange={setDraft} />
            </Field.Root>
            <Drawer.Actions>
              <Drawer.Close render={<Button />}>Cancel</Drawer.Close>
              <Button variant="primary" onClick={save}>
                Save
              </Button>
            </Drawer.Actions>
          </Drawer.Popup>
        </Drawer.Portal>
      </Drawer.Root>
      <span>Track: {name}</span>
    </div>
  );
}
