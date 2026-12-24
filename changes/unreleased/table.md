---
type: added
component: table
---

Table: a semantic HTML table on a glass surface, with rows separated by hairlines, the header row in muted caption style, a raised tint on the hovered row, numbers aligned at the end (`align`) in tabular figures, and a footer for totals. A table wider than its container scrolls sideways inside it (composing `ScrollArea`), in a keyboard-scrollable region named like the table. Parts: `Table.Root`, `.Caption`, `.Header`, `.Body`, `.Footer`, `.Row`, `.Head` (whose `scope` follows its row group) and `.Cell`. No sorting, selection or virtualisation.
