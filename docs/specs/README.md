# Design specs

A spec describes one component (or the shared visual language) in our own words, before anyone implements it. Specs are written by an **Observer** session (`observe` skill) and implemented by a separate **Implementer** session (`implement-gap` skill); see [clean-room.md](../standards/clean-room.md).

A spec MUST NOT contain another product's CSS, colour values, SVG data or wording. Screenshots and notes stay in `plan/` (gitignored).

## Template

```markdown
# <Component> spec

> Status: draft | accepted · Source: <what was observed, in words: "operator screenshot 2026-12-18", "public website, viewed 2026-12-20"> · Gap: `<id>`

## Purpose
One paragraph: what it is for and when to use it instead of something else.

## Anatomy
The parts, from back to front, and which are decorative.

## States and variants
Each state (rest, hover, pressed, on, disabled, focus, invalid…) and how it looks and feels different, without relying on colour alone.

## Interaction and keyboard
Pointer, touch and keyboard behaviour; the WAI-ARIA pattern it follows.

## Motion
What moves, roughly how long, and the reduced-motion fallback.

## Visual description
Materials, light, depth and proportions in words and approximate ratios. Colours by role ("warm orange face, darker wall"), never by value.

## Accessibility
Name, role, state, contrast risks.

## Out of scope
What this component deliberately does not do.
```
