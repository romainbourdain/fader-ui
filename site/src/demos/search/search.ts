import { typeLabels, type Sound, type SoundType } from './data.ts';

export const TEMPO_MIN = 60;
export const TEMPO_MAX = 160;
export const ANY_KEY = 'any';

export type Sort = 'relevance' | 'newest' | 'popular' | 'name' | 'tempo';

export interface Criteria {
  query: string;
  types: SoundType[];
  characters: string[];
  tempo: [number, number];
  key: string;
  onlyFavourites: boolean;
  sort: Sort;
}

/** The words of a query, lower case; `f#` also finds `F♯`. */
export function terms(query: string): string[] {
  return query
    .toLowerCase()
    .replaceAll('#', '♯')
    .split(/\s+/)
    .filter(Boolean);
}

function haystack(sound: Sound): string {
  return [sound.name, typeLabels[sound.type], sound.author, sound.key ?? '', sound.bpm ? `${sound.bpm} bpm` : '', ...sound.tags].join(' ').toLowerCase();
}

/** How well a sound matches: a name that starts with a word beats one that contains it, which beats a tag or an author. */
function score(sound: Sound, words: string[]): number {
  const name = sound.name.toLowerCase();
  return words.reduce((total, word) => {
    if (name.split(/[\s,]+/).some((part) => part.startsWith(word))) return total + 3;
    if (name.includes(word)) return total + 2;
    if (sound.tags.includes(word)) return total + 2;
    return total + 1;
  }, 0);
}

export function tempoNarrowed(tempo: readonly [number, number]): boolean {
  return tempo[0] > TEMPO_MIN || tempo[1] < TEMPO_MAX;
}

/** Every filter but the sound type, so the type checkboxes can show how many sounds each would give. */
function matchesExceptType(sound: Sound, criteria: Criteria, favourites: ReadonlySet<string>, words: string[]): boolean {
  const text = haystack(sound);
  if (!words.every((word) => text.includes(word))) return false;
  if (criteria.characters.length > 0 && !criteria.characters.every((c) => sound.tags.includes(c))) return false;
  if (tempoNarrowed(criteria.tempo) && (sound.bpm === undefined || sound.bpm < criteria.tempo[0] || sound.bpm > criteria.tempo[1])) return false;
  if (criteria.key !== ANY_KEY && sound.key !== criteria.key) return false;
  if (criteria.onlyFavourites && !favourites.has(sound.id)) return false;
  return true;
}

/**
 * The sounds that match, sorted, and how many each type would give. `favourites` is the set as it was when the
 * search ran, so un-starring a sound with "Only favourites" on does not pull it out from under the pointer.
 */
export function search(sounds: readonly Sound[], criteria: Criteria, favourites: ReadonlySet<string>): { results: Sound[]; typeCounts: Record<SoundType, number> } {
  const words = terms(criteria.query);
  const typeCounts: Record<SoundType, number> = { loop: 0, 'one-shot': 0, preset: 0, kit: 0 };
  const results: Sound[] = [];
  for (const sound of sounds) {
    if (!matchesExceptType(sound, criteria, favourites, words)) continue;
    typeCounts[sound.type] += 1;
    if (criteria.types.length === 0 || criteria.types.includes(sound.type)) results.push(sound);
  }
  const byPopularity = (a: Sound, b: Sound) => b.downloads - a.downloads;
  const compare: Record<Sort, (a: Sound, b: Sound) => number> = {
    relevance: (a, b) => (words.length > 0 ? score(b, words) - score(a, words) : 0) || byPopularity(a, b),
    newest: (a, b) => b.added.localeCompare(a.added),
    popular: byPopularity,
    name: (a, b) => a.name.localeCompare(b.name),
    tempo: (a, b) => (a.bpm ?? Infinity) - (b.bpm ?? Infinity) || a.name.localeCompare(b.name),
  };
  results.sort(compare[criteria.sort]);
  return { results, typeCounts };
}

/** Splits text around the query's words, so the matches can be marked. */
export function splitMatches(text: string, words: string[]): { text: string; match: boolean }[] {
  const wanted = words.filter((word) => word.length > 0);
  if (wanted.length === 0) return [{ text, match: false }];
  // Longest first, so `kick` is marked whole rather than its `k`. A single letter is marked only where a word
  // starts: marking every `k` in a card is noise, though the search itself still matches it anywhere.
  const patterns = [...wanted]
    .sort((a, b) => b.length - a.length)
    .map((word) => {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return word.length === 1 ? `(?<![\\p{L}\\p{N}])${escaped}` : escaped;
    });
  return text
    .split(new RegExp(`(${patterns.join('|')})`, 'giu'))
    .filter((part) => part.length > 0)
    .map((part) => ({ text: part, match: wanted.includes(part.toLowerCase()) }));
}
