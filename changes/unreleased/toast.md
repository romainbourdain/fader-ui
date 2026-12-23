---
type: added
component: toast
---

Toast: short messages on floating glass at an edge of the screen that go away by themselves. Each has a status icon on its tinted plate (the toast's `type`: `success`, `warning`, `danger`, or a neutral note), a title, a description, an optional action (a small Button) and a close button. Several pile up into a stack that spreads out under the pointer or the keyboard (which also pauses their timers), and a toast can be swiped away towards its edge. Six placements; reduced motion shows and hides them at once. Built on Base UI's Toast: `Toast.Provider`, `Toast.Portal`, `Toast.Viewport`, `Toast.Root`, `Toast.Title`, `Toast.Description`, `Toast.Action`, `Toast.Close`, with `Toast.useManager()` and `Toast.createManager()` to add them.
