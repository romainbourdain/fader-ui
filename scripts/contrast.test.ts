import { describe, expect, it } from 'vitest';
import { grain } from '../src/tokens/tokens.ts';
import { contrastPairs, grainBounds, grainSpecks, opaqueFallbacks, parseColor } from './contrast.ts';

describe('token contrast', () => {
  // Invariant: every contrast pair the visual-language spec requires meets its minimum, including
  // gradient ends and glass over any backdrop, which axe cannot measure. Breaks when a token edit
  // lowers one of them. An ornament's pair has a ceiling too (a rack ear's screws stay under the 3:1
  // every control keeps): breaks when a token edit makes the ornament louder than that.
  it.each(contrastPairs().map((p) => [`${p.group} (${p.theme}): ${p.label}`, p] as const))('%s', (_, pair) => {
    expect(pair.ratio).toBeGreaterThanOrEqual(pair.min);
    if (pair.max !== undefined) expect(pair.ratio).toBeLessThanOrEqual(pair.max);
  });

  // Invariant: no speck of the grain stands further than 1.1:1 from the face under it, on any material, in
  // either theme (visual-language *Grain*: the one bound, a ceiling). Breaks when a speck is made stronger,
  // or a face lighter or darker, past the ceiling.
  it.each(grainBounds().map((b) => [`${b.theme}: ${b.label}`, b] as const))('grain, %s', (_, bound) => {
    expect(bound.ratio).toBeLessThanOrEqual(bound.max);
  });

  // Invariant: the pairs on a grained face are measured at specks at least as strong as any the image
  // draws, and no two specks share a pixel (two would add up past the strongest). Breaks when the grain
  // generator gains a stronger level or overlapping layers and `grain` is left as it was.
  it('grain image: every speck is within the two the pairs are measured at, and none overlaps another', () => {
    const specks = grainSpecks();
    expect(specks.length).toBeGreaterThan(0);
    const limit = { 0: parseColor(grain.darkest).a, 255: parseColor(grain.lightest).a } as Record<number, number>;
    for (const { colour } of specks) expect(colour.a).toBeLessThanOrEqual(limit[colour.r] ?? 0);
    expect(new Set(specks.map((s) => `${s.x},${s.y}`)).size).toBe(specks.length);
  });

  // Invariant: under reduced transparency glass keeps its tone. Breaks if a tint changes and its
  // `-opaque` fallback is not recomputed.
  it.each(opaqueFallbacks().map((f) => [`${f.theme} ${f.tint}`, f] as const))('%s fallback matches the tint over the canvas', (_, f) => {
    for (const c of ['r', 'g', 'b'] as const) expect(Math.abs(f.actual[c] - f.expected[c])).toBeLessThanOrEqual(1);
  });
});
