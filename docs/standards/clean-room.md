# Clean room, references and assets

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as in RFC 2119 and RFC 8174. `AGENTS.md` rules 15 to 17 carry the short form.

fader-ui has its own identity. It is inspired by references, never copied from them.

## References

| Reference | What we take | What we never take |
|---|---|---|
| shadcn/ui | The catalogue: which components exist (`parity/shadcn-catalogue.json`, names only) | Its source, registry files, class lists, API names that are not generic, docs wording |
| openbot.run (and similar hardware-styled UIs) | Ideas: materials, depth, light, the kinds of controls, as described in a design spec | Its CSS, SVGs, images, fonts, colours sampled from it, layouts traced from it, text |
| Base UI | Everything its docs and package offer: it is our dependency (MIT) | — |

## Where knowledge comes from

1. You MAY learn from: public documentation and specifications (WAI-ARIA Authoring Practices, WCAG, MDN, Base UI docs), screenshots the operator provides, and design specs in `docs/specs/`.
2. You MUST learn ideas and behaviour only. You MUST NOT copy another product's code, CSS, SVG paths, icons, images, fonts, colour values or wording, in components, stories, tests or docs.
3. Generic component names (Button, Dialog, Tabs) are fine. Our prop names and parts are designed for fader-ui (`docs/standards/components.md`), not mirrored from another library.

## Observer and Implementer

Two roles keep what is learned from a reference apart from the code. One agent session MUST NOT take both.

1. **Observer** (`observe` skill). Studies a reference: the operator's screenshots, or a public website viewed in a browser. It:
   - MUST only produce a design spec in `docs/specs/<id>.md` (plus the `docs/parity.md` that `bun run parity` regenerates from it; never code, tokens or styles), in our own words: purpose, anatomy, states, interactions, keyboard, motion, accessibility, and the visual description (materials, light, depth, proportions);
   - MAY record measurements (relative sizes, rough proportions, timings) as approximate numbers in the spec, and MAY describe colours by role and family ("warm orange face, darker burnt-orange wall"); it MUST NOT record exact colour values, CSS declarations, shadow strings or SVG data from the reference;
   - MAY keep screenshots and notes in `plan/` (gitignored); they MUST NOT be committed, linked or attached to PRs.
2. **Implementer** (`implement-gap` skill). Writes code from `docs/specs/<id>.md`, Base UI docs and the operator's screenshots. It MUST NOT open the reference website, its stylesheets or its assets. Our own token values are chosen in `src/tokens/tokens.ts`.

## Assets

1. Icons and glyphs in components and stories MUST be drawn by us in code (inline SVG written for fader-ui, released under the repository's MIT licence) or come from an icon set under MIT, ISC, Apache-2.0 or OFL, taken from its original source with the version recorded in `ATTRIBUTION.md` in the same PR.
2. Fonts: the library ships system font stacks only. A bundled font needs an RFC first.
3. Brand names of other companies or products MUST NOT appear in component names, story labels or demo content.

## When something is wrong

If an asset's origin is unclear, leave it out and draw a replacement. If you find copied material, remove it in its own PR and say what it was.
