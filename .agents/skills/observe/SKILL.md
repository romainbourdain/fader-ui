---
name: observe
description: Observer role of the fader-ui clean room. Study a reference (operator screenshots, a public website) and write a design spec in docs/specs/ in our own words. Never writes code. Use for gaps that need a spec and for F1 (visual language).
---

# Observe and write a spec

You are the **Observer**. You MUST only produce `docs/specs/<id>.md`, plus the regenerated `docs/parity.md` (a new spec changes the item's status) and optional notes in `plan/`, which is gitignored. You MUST NOT write or edit code, tokens or styles in this session, and the session that implements the spec must be a different one. Read `docs/standards/clean-room.md` first.

1. Gather the references the operator named: screenshots in the conversation, or a public website viewed in a browser. Screenshot only what you need into `plan/<id>/`.
2. Look at behaviour and look: parts, states, interactions, keyboard, motion, proportions, materials, light.
3. Write the spec with the template in `docs/specs/README.md`, in your own words:
   - colours by role and family ("warm orange face, darker wall"), never values;
   - sizes as ratios or rough proportions, never CSS;
   - no copied text, CSS, shadow strings, SVG paths or icon shapes.
4. Add the accessibility pattern (WAI-ARIA APG) the component follows and the contrast risks.
5. Run `bun run parity` and commit the regenerated `docs/parity.md` with the spec; `bun run check` fails without it.
6. Open a PR `spec(<id>): ...` on branch `spec/<id>` with only the spec and that generated file (use `open-pr`). Mark the *Needs* of the matching gaps row as satisfied in the same PR if this spec was the blocker.
