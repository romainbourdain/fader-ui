---
type: added
component: dialog
---

Dialog: a modal window on floating glass over the smoked scrim, centred in the viewport. Built on Base UI's Dialog (focus trap, Escape, focus back to the trigger): `Dialog.Root`, `Dialog.Trigger`, `Dialog.Portal`, `Dialog.Backdrop` (the scrim), `Dialog.Popup`, `Dialog.Title`, `Dialog.Description`, `Dialog.Close`, and `Dialog.Actions`, a row for the buttons at the end edge. Long content scrolls inside the popup, which keeps a margin from the viewport's edges. It fades and grows in, fades out faster, and appears at once under reduced motion. New tokens: `dialog-inline-size`, `dialog-viewport-margin`.
