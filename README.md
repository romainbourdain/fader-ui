<img src="assets/icon.svg" width="64" height="64" alt="">

# fader-ui

A React component library with a hardware-inspired design system: mechanical keycaps, knobs, faders, status lights, split-flap and dot-matrix displays, on warm, tactile, glassy surfaces. Built on [Base UI](https://base-ui.com) for behaviour and accessibility, styled with plain CSS and design tokens, in light and dark.

> Status: early. **1 of 71** catalogue components done; see [docs/parity.md](docs/parity.md) and the work list in [docs/gaps.md](docs/gaps.md).

## Use

```tsx
import 'fader-ui/styles.css';
import { KeyBed, Keycap } from 'fader-ui';

<KeyBed>
  <Keycap tone="orange" defaultPressed>
    Synth
  </Keycap>
</KeyBed>;
```

Set `data-theme="light"` or `data-theme="dark"` on any ancestor (otherwise the OS preference applies). Override anything with your own CSS: fader-ui's styles live in `@layer fader.*`, so unlayered CSS wins, and design values (colours, shadows, fonts, spacing, durations, easings, opacity, z-index) are `--fader-*` custom properties.

## Develop

```sh
bun install
bun run dev                # Storybook on :6006
bun run check              # tokens, parity, types, lint, tests, build
bun run test:visual        # screenshots + axe of every story, light and dark (needs Docker)
```

## How this repository is built

Most of the code is written by AI coding agents (Claude Code, Codex) under one set of rules, following the methodology of the ArtCraft apps:

- **[AGENTS.md](AGENTS.md)** is the constitution: numbered MUST/SHOULD rules (RFC 2119) plus a `## This repository` section. `CLAUDE.md` only imports it. Details live in [docs/standards/](docs/standards/); rules change only through a rules PR ([RFC-0000](docs/rfcs/0000-process.md)).
- **A measurable target.** [parity/catalog.ts](parity/catalog.ts) lists the system primitives of the shadcn/ui catalogue (names only) plus our hardware components. `bun run parity` derives each item's status from the source tree into [docs/parity.md](docs/parity.md); [docs/gaps.md](docs/gaps.md) is the ranked work list, and CI fails if the two disagree.
- **Clean room.** An Observer session studies references and writes a spec in [docs/specs/](docs/specs/); a separate Implementer session codes from the spec, never from the reference ([clean-room.md](docs/standards/clean-room.md)).
- **One task, one worktree, one branch, one PR**, with a fixed PR description that says what ran and what did not. A fresh-context agent reviews (`review-pr`); the operator merges.
- **Mechanical guards over prose**: stylelint rejects hex and colour functions, raw `px`, and literal colours, shadows, fonts, opacity, z-index, durations and easings outside the token file, ESLint forbids other styling systems, every story is a screenshot + axe test in a pinned container, generated files are checked for staleness.
- **Workflow skills** in [.agents/skills/](.agents/skills/) (shared with Claude Code via `.claude/skills`): `pick-gap` → `observe` (spec) → `implement-gap` → `open-pr` → `review-pr`.

## Licence

[MIT](LICENSE) © 2026 Romain Bourdain.
