---
type: added
component: menubar
---

Menubar: a row of menus that stays on screen, as at the top of a desktop application, built on Base UI's Menubar and Menu. The bar is a glass surface pill (the panel corner when `orientation="vertical"`) holding ghost-pill triggers; the trigger of the open menu sits on a raised plate with a 3:1 edge, and keyboard focus draws the two-tone ring. Compound parts: `Menubar.Root`, `Menubar.Menu`, `Menubar.Trigger`, and DropdownMenu's own menu parts under Menubar names (`Popup`, `Item`, `LinkItem`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `GroupLabel`, `Separator`, `SubmenuRoot`, `SubmenuTrigger`), so the menus are DropdownMenu's floating glass.
