---
type: added
component: navigation-menu
---

NavigationMenu: links to the sections of a site, as in its header, built on Base UI's Navigation Menu. The bar is a glass surface pill (the panel corner when `orientation="vertical"`) of ghost-pill triggers with a chevron and plain links; each trigger opens a panel of links on floating glass, which slides from one trigger to the next and resizes to the new panel. Links in a panel take an optional `description`, `Content` lays them out in one or two `columns`, the current page (`active`, `aria-current="page"`) sits on a raised plate with a 3:1 edge, and the highlighted link shows a raised plate and a leading marker. Compound parts: `NavigationMenu.Root`, `List`, `Item`, `Trigger`, `Content`, `Link`, `Popup`.
