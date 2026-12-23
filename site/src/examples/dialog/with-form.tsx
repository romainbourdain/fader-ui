import { Button, Dialog, Field, Input } from 'fader-ui';
import { useState } from 'react';

export default function DialogWithForm() {
  const [name, setName] = useState('Bass take 3');
  const [draft, setDraft] = useState(name);
  return (
    <div style={{ display: 'grid', gap: '0.75rem', justifyItems: 'center' }}>
      <Dialog.Root onOpenChange={(open) => open && setDraft(name)}>
        <Dialog.Trigger render={<Button />}>Rename</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Popup>
            <Dialog.Title>Rename track</Dialog.Title>
            <Dialog.Description>The name shows on the channel strip and in the mixer.</Dialog.Description>
            <Field.Root>
              <Field.Label>Track name</Field.Label>
              <Input value={draft} onValueChange={setDraft} />
            </Field.Root>
            <Dialog.Actions>
              <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
              <Dialog.Close render={<Button variant="primary" />} onClick={() => setName(draft)}>
                Rename
              </Dialog.Close>
            </Dialog.Actions>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
      <span>Track: {name}</span>
    </div>
  );
}
