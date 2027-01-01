import { describe, expect, it } from 'vitest';
import { contrastPairs, opaqueFallbacks } from './contrast.ts';

describe('token contrast', () => {
  // Invariant: every contrast pair the visual-language spec requires meets its minimum, including
  // gradient ends and glass over any backdrop, which axe cannot measure. Breaks when a token edit
  // lowers one of them. An ornament's pair has a ceiling too (a rack ear's screws stay under the 3:1
  // every control keeps): breaks when a token edit makes the ornament louder than that.
  it.each(contrastPairs().map((p) => [`${p.group} (${p.theme}): ${p.label}`, p] as const))('%s', (_, pair) => {
    expect(pair.ratio).toBeGreaterThanOrEqual(pair.min);
    if (pair.max !== undefined) expect(pair.ratio).toBeLessThanOrEqual(pair.max);
  });

  // Invariant: under reduced transparency glass keeps its tone. Breaks if a tint changes and its
  // `-opaque` fallback is not recomputed.
  it.each(opaqueFallbacks().map((f) => [`${f.theme} ${f.tint}`, f] as const))('%s fallback matches the tint over the canvas', (_, f) => {
    for (const c of ['r', 'g', 'b'] as const) expect(Math.abs(f.actual[c] - f.expected[c])).toBeLessThanOrEqual(1);
  });
});
