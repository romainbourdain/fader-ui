---
type: added
component: dropdown-menu
---

DropdownMenu: a list of actions that opens from a button, on floating glass, built on Base UI's Menu, as compound parts (`DropdownMenu.Root`, `Trigger`, `Popup`, `Item`, `LinkItem`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `GroupLabel`, `Separator`, `SubmenuRoot`, `SubmenuTrigger`). The trigger renders your own control (`render={<Button />}`). The menu opens below it, lined up with its start edge, and scrolls when it runs out of room; a submenu opens beside its trigger with its first item level with it, and a chevron points the way. The highlighted item sits on a raised glass plate with a short marker at its leading edge, as in Select; a checked item shows a check, a chosen radio item a dot, and a submenu trigger keeps its plate while its submenu is open. `variant="destructive"` prints an item in the danger text shade and highlights it on the danger plate. New token: `menu-min-inline-size`.
