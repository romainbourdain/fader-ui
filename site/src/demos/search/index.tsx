import {
  Badge,
  Button,
  Card,
  Checkbox,
  DotMatrix,
  Drawer,
  Input,
  Kbd,
  Keycap,
  Label,
  Led,
  ScrollArea,
  Select,
  Separator,
  Skeleton,
  Slider,
  Switch,
  Toggle,
  ToggleGroup,
} from 'fader-ui';
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import type { DemoMeta } from '../registry.ts';
import { characters, keys, popularSearches, sounds, typeLabels, typeTones, type Sound, type SoundType } from './data.ts';
import { BrandMark, CloseIcon, GridIcon, HeartIcon, ListIcon, PlayIcon, SearchIcon, SlidersIcon, StopIcon } from './icons.tsx';
import { ANY_KEY, search, splitMatches, tempoNarrowed, terms, TEMPO_MAX, TEMPO_MIN, type Criteria, type Sort } from './search.ts';
import './search.css';

export const meta: DemoMeta = {
  title: 'Search',
  description: 'A sound library’s search screen: instant results, filters, highlighted matches and a details drawer.',
  order: 5,
};

/** Results shown at first, and added by each “Show more”. */
const PAGE = 12;
/** How long the search field waits for typing to pause before searching, in ms. */
const TYPING_PAUSE = 250;
/** The pretend round trip of a search, in ms: long enough to show the loading state, short enough to feel instant. */
const LATENCY = 350;

const sortItems: { value: Sort; label: string }[] = [
  { value: 'relevance', label: 'Best match' },
  { value: 'newest', label: 'Newest' },
  { value: 'popular', label: 'Most downloaded' },
  { value: 'name', label: 'Name, A to Z' },
  { value: 'tempo', label: 'Tempo, slow first' },
];
const keyItems = [{ value: ANY_KEY, label: 'Any key' }, ...keys.map((k) => ({ value: k, label: k }))];
const soundTypes = Object.keys(typeLabels) as SoundType[];
const typePlurals: Record<SoundType, string> = { loop: 'Loops', 'one-shot': 'One-shots', preset: 'Presets', kit: 'Kits' };

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const formatDate = (iso: string) => dateFormat.format(new Date(`${iso}T12:00:00`));

/** Text with the query's words marked. */
function Highlight({ text, words }: { text: string; words: string[] }) {
  return (
    <>
      {splitMatches(text, words).map((part, index) =>
        part.match ? (
          <mark key={index} className="sx-mark">
            {part.text}
          </mark>
        ) : (
          part.text
        ),
      )}
    </>
  );
}

/** Bar heights for a pretend waveform, from 0 to 1: the same for a sound every time, drawn from its id. */
function waveHeights(sound: Sound, bars: number): number[] {
  let seed = [...sound.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const shortHit = sound.type === 'one-shot';
  const humps = 2 + (seed % 3);
  return Array.from({ length: bars }, (_, i) => {
    const envelope = shortHit ? Math.max(0.08, 1 - i / (bars * 0.55)) : 0.55 + 0.45 * Math.abs(Math.sin((i / bars) * Math.PI * humps));
    return Math.max(0.08, envelope * (0.35 + random() * 0.65));
  });
}

/** A sound's pretend waveform in a dark well. Decorative. */
function Waveform({ sound, playing, bars = 48 }: { sound: Sound; playing: boolean; bars?: number }) {
  const heights = useMemo(() => waveHeights(sound, bars), [sound, bars]);
  const width = bars * 4;
  return (
    <div className="sx-wave" data-tone={typeTones[sound.type]} data-playing={playing ? '' : undefined} aria-hidden="true">
      <svg viewBox={`0 0 ${width} 40`} preserveAspectRatio="none">
        {heights.map((h, i) => (
          <rect key={i} x={i * 4 + 0.75} y={20 - h * 18} width="2.5" height={h * 36} rx="1.25" />
        ))}
      </svg>
      <span className="sx-wave-head" />
    </div>
  );
}

/** The tempo range. It moves freely while dragged and searches once it is let go (or on each arrow key press). */
function TempoSlider({ tempo, onTempo }: { tempo: [number, number]; onTempo: (tempo: [number, number]) => void }) {
  const [draft, setDraft] = useState(tempo);
  // A chip or "Clear filters" changes the tempo from outside: take it over. Remounting the slider instead would
  // drop the keyboard focus, since every arrow key press commits a value.
  const [committed, setCommitted] = useState(tempo);
  if (committed !== tempo) {
    setCommitted(tempo);
    setDraft(tempo);
  }
  const pair = (value: number | readonly number[]): [number, number] => (Array.isArray(value) ? [value[0] ?? TEMPO_MIN, value[1] ?? TEMPO_MAX] : tempo);
  return (
    <Slider.Root
      className="sx-tempo"
      value={draft}
      min={TEMPO_MIN}
      max={TEMPO_MAX}
      minStepsBetweenValues={4}
      onValueChange={(value) => setDraft(pair(value))}
      onValueCommitted={(value) => onTempo(pair(value))}
    >
      <Slider.Label>Tempo</Slider.Label>
      <span className="sx-tempo-value" aria-hidden="true">
        {tempoNarrowed(draft) ? `${draft[0]} to ${draft[1]} BPM` : 'Any'}
      </span>
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb index={0} getAriaLabel={() => 'Slowest tempo'} getAriaValueText={(_, value) => `${value} BPM`} />
          <Slider.Thumb index={1} getAriaLabel={() => 'Fastest tempo'} getAriaValueText={(_, value) => `${value} BPM`} />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}

interface FiltersProps {
  types: SoundType[];
  onTypes: (types: SoundType[]) => void;
  typeCounts: Record<SoundType, number>;
  chars: string[];
  onChars: (chars: string[]) => void;
  tempo: [number, number];
  onTempo: (tempo: [number, number]) => void;
  musicalKey: string;
  onKey: (key: string) => void;
  onlyFavourites: boolean;
  onOnlyFavourites: (on: boolean) => void;
  favouriteCount: number;
}

/** The filter controls. Rendered in the side panel on wide screens and in a drawer on narrow ones, each with its own ids. */
function Filters(props: FiltersProps) {
  const id = useId();
  const toggleType = (type: SoundType, on: boolean) => props.onTypes(on ? [...props.types, type] : props.types.filter((t) => t !== type));
  return (
    <div className="sx-filters">
      <fieldset className="sx-fieldset">
        <legend className="sx-legend">Type</legend>
        <ul className="sx-checks" role="list">
          {soundTypes.map((type) => (
            <li key={type}>
              <Label className="sx-check">
                <Checkbox checked={props.types.includes(type)} onCheckedChange={(on) => toggleType(type, on)} />
                <span className="sx-check-label">{typePlurals[type]}</span>
                <span className="sx-count">
                  {props.typeCounts[type]}
                  <span className="sx-sr-only"> {props.typeCounts[type] === 1 ? 'sound' : 'sounds'}</span>
                </span>
              </Label>
            </li>
          ))}
        </ul>
      </fieldset>

      <Separator className="sx-rule" />

      <div className="sx-fieldset">
        <h3 className="sx-legend" id={`${id}-character`}>
          Character
        </h3>
        <div className="sx-chips" role="group" aria-labelledby={`${id}-character`}>
          {characters.map((c) => (
            <Toggle key={c} size="sm" pressed={props.chars.includes(c)} onPressedChange={(on) => props.onChars(on ? [...props.chars, c] : props.chars.filter((x) => x !== c))}>
              {c}
            </Toggle>
          ))}
        </div>
      </div>

      <Separator className="sx-rule" />

      <TempoSlider tempo={props.tempo} onTempo={props.onTempo} />
      <p className="sx-hint">Narrowing the tempo hides sounds that have none, such as presets.</p>

      <Separator className="sx-rule" />

      <Select.Root items={keyItems} value={props.musicalKey} onValueChange={(value) => props.onKey(value ?? ANY_KEY)}>
        <div className="sx-select">
          <Select.Label>Key</Select.Label>
          <Select.Trigger size="sm">
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
        </div>
        <Select.Popup>
          {keyItems.map((item) => (
            <Select.Item key={item.value} value={item.value}>
              {item.label}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>

      <Separator className="sx-rule" />

      <Label className="sx-switch">
        <span>
          Only favourites
          <span className="sx-hint sx-hint-inline">{plural(props.favouriteCount, 'sound', 'sounds')} saved</span>
        </span>
        <Switch tone="coral" checked={props.onlyFavourites} onCheckedChange={props.onOnlyFavourites} />
      </Label>
    </div>
  );
}

function ResultCard({
  sound,
  words,
  favourite,
  onFavourite,
  playing,
  onPlay,
  onOpen,
}: {
  sound: Sound;
  words: string[];
  favourite: boolean;
  onFavourite: (on: boolean) => void;
  playing: boolean;
  onPlay: (on: boolean) => void;
  onOpen: () => void;
}) {
  const facts = [typeLabels[sound.type], sound.bpm ? `${sound.bpm} BPM` : null, sound.key ?? null, sound.size].filter(Boolean).join(' · ');
  return (
    <Card.Root render={<article />} className="sx-card" focusRing="inset">
      <Card.Header>
        <Card.Title>
          <Card.Link render={<button type="button" onClick={onOpen} />} className="sx-card-open">
            <Highlight text={sound.name} words={words} />
          </Card.Link>
        </Card.Title>
        <Card.Description>
          <Highlight text={facts} words={words} />
        </Card.Description>
        <Card.Aside>
          <Toggle size="sm" className="sx-fav" pressed={favourite} onPressedChange={onFavourite} aria-label={`Favourite ${sound.name}`}>
            <HeartIcon filled={favourite} />
          </Toggle>
        </Card.Aside>
      </Card.Header>
      <Card.Body className="sx-card-body">
        <Waveform sound={sound} playing={playing} />
        <ul className="sx-tags" role="list" aria-label="Tags">
          <li>
            <Badge tone={typeTones[sound.type]}>{typeLabels[sound.type]}</Badge>
          </li>
          {sound.tags.map((tag) => (
            <li key={tag}>
              <Badge>
                <Highlight text={tag} words={words} />
              </Badge>
            </li>
          ))}
        </ul>
      </Card.Body>
      <Card.Footer className="sx-card-footer">
        <span>
          by <Highlight text={sound.author} words={words} />
        </span>
        <Toggle size="sm" pressed={playing} onPressedChange={onPlay} aria-label={`Audition ${sound.name}`} className="sx-play">
          {playing ? <StopIcon /> : <PlayIcon />}
          Audition
          <Led lit={playing} />
        </Toggle>
      </Card.Footer>
    </Card.Root>
  );
}

function SkeletonCard() {
  return (
    <Card.Root className="sx-card-skeleton">
      <Skeleton className="sx-skel-title" />
      <Skeleton className="sx-skel-line" />
      <Skeleton shape="block" className="sx-skel-wave" />
      <div className="sx-skel-row">
        <Skeleton className="sx-skel-tag" />
        <Skeleton className="sx-skel-tag" />
        <Skeleton className="sx-skel-tag" />
      </div>
    </Card.Root>
  );
}

function Details({
  sound,
  favourite,
  onFavourite,
  playing,
  onPlay,
  onSearchTag,
}: {
  sound: Sound;
  favourite: boolean;
  onFavourite: (on: boolean) => void;
  playing: boolean;
  onPlay: (on: boolean) => void;
  onSearchTag: (tag: string) => void;
}) {
  const readout = sound.bpm ? `${sound.bpm} BPM` : sound.size;
  const facts: [string, ReactNode][] = [
    ['Type', typeLabels[sound.type]],
    ['Tempo', sound.bpm ? `${sound.bpm} BPM` : 'None'],
    ['Key', sound.key ?? 'None'],
    [sound.type === 'preset' ? 'Controls' : sound.type === 'kit' ? 'Size' : 'Length', sound.size],
    ['Author', sound.author],
    ['Added', formatDate(sound.added)],
    ['Downloads', sound.downloads.toLocaleString('en-GB')],
  ];
  return (
    <>
      <Drawer.Title>{sound.name}</Drawer.Title>
      <Drawer.Description>{sound.description}</Drawer.Description>

      <Card.Root variant="module" tone="ink" className="sx-deck">
        <Card.Header>
          <Card.Title render={<h3 />}>Preview</Card.Title>
          <Card.Aside>
            <Led lit={playing} label={playing ? 'Audition: on' : 'Audition: off'} />
          </Card.Aside>
        </Card.Header>
        <Card.Body className="sx-deck-body">
          <DotMatrix text={readout} tone="orange" decorative />
          <Waveform sound={sound} playing={playing} bars={64} />
          <Keycap tone={typeTones[sound.type]} pressed={playing} onPressedChange={onPlay} icon={playing ? <StopIcon /> : <PlayIcon />}>
            Audition
          </Keycap>
        </Card.Body>
        <Card.Footer>
          <strong>{sound.id.toUpperCase()}</strong>
          <span>No sound plays in this demo</span>
        </Card.Footer>
      </Card.Root>

      <dl className="sx-facts">
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="sx-similar">
        <h3 className="sx-legend">Find similar</h3>
        <ul className="sx-chips" role="list">
          {sound.tags.map((tag) => (
            <li key={tag}>
              <Button size="sm" onClick={() => onSearchTag(tag)} aria-label={`Search for ${tag}`}>
                <SearchIcon />
                {tag}
              </Button>
            </li>
          ))}
        </ul>
      </div>

      <Drawer.Actions>
        <Toggle pressed={favourite} onPressedChange={onFavourite} className="sx-fav-wide">
          <HeartIcon filled={favourite} />
          Favourite
        </Toggle>
        <Drawer.Close render={<Button variant="primary" />}>Close</Drawer.Close>
      </Drawer.Actions>
    </>
  );
}

const defaultFavourites = new Set(['lp-01', 'os-01', 'pr-04', 'kt-04']);

export default function SearchDemo() {
  const [query, setQuery] = useState('');
  const [types, setTypes] = useState<SoundType[]>([]);
  const [chars, setChars] = useState<string[]>([]);
  const [tempo, setTempo] = useState<[number, number]>([TEMPO_MIN, TEMPO_MAX]);
  const [musicalKey, setMusicalKey] = useState(ANY_KEY);
  const [onlyFavourites, setOnlyFavourites] = useState(false);
  const [sort, setSort] = useState<Sort>('relevance');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [favourites, setFavourites] = useState<ReadonlySet<string>>(defaultFavourites);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Sound | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE);
  const [searching, setSearching] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  /** Set by "Find similar": the card that opened the drawer is replaced by the new results, so focus goes to the search field. */
  const focusSearchOnClose = useRef(false);
  const resultsRef = useRef<HTMLElement>(null);

  const criteria = useMemo<Criteria>(
    () => ({ query: query.trim(), types, characters: chars, tempo, key: musicalKey, onlyFavourites, sort }),
    [query, types, chars, tempo, musicalKey, onlyFavourites, sort],
  );
  // A search reads the favourites as they are when it runs; starring or un-starring a sound does not run one.
  const favouritesRef = useRef(favourites);
  useEffect(() => {
    favouritesRef.current = favourites;
  }, [favourites]);
  const [applied, setApplied] = useState<{ criteria: Criteria; favourites: ReadonlySet<string> }>({ criteria, favourites });

  // Typing waits for a pause; the other filters search at once. Each search takes a pretend round trip,
  // during which the results show skeletons. One status message is announced when the results arrive.
  useEffect(() => {
    if (criteria === applied.criteria) {
      const reset = setTimeout(() => setSearching(false), 0);
      return () => clearTimeout(reset);
    }
    let arrive: ReturnType<typeof setTimeout> | undefined;
    const start = setTimeout(
      () => {
        setSearching(true);
        arrive = setTimeout(() => {
          const snapshot = favouritesRef.current;
          const { results } = search(sounds, criteria, snapshot);
          setApplied({ criteria, favourites: snapshot });
          setVisible(PAGE);
          setSearching(false);
          setAnnouncement(
            results.length === 0
              ? `No sounds found${criteria.query ? ` for “${criteria.query}”` : ''}.`
              : `${plural(results.length, 'sound', 'sounds')} found${criteria.query ? ` for “${criteria.query}”` : ''}.`,
          );
        }, LATENCY);
      },
      criteria.query !== applied.criteria.query ? TYPING_PAUSE : 0,
    );
    return () => {
      clearTimeout(start);
      clearTimeout(arrive);
    };
  }, [criteria, applied]);

  const { results, typeCounts } = useMemo(() => search(sounds, applied.criteria, applied.favourites), [applied]);
  const appliedQuery = applied.criteria.query;
  const words = useMemo(() => terms(appliedQuery), [appliedQuery]);
  const shown = results.slice(0, visible);

  // `/` jumps to the search field from anywhere except another field, and not while a drawer holds the focus.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || event.defaultPrevented) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], [role="combobox"], [role="listbox"], [role="menu"], [role="dialog"]')) return;
      if (document.querySelector('[role="dialog"]')) return;
      event.preventDefault();
      searchRef.current?.focus();
      searchRef.current?.select();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const setFavourite = useCallback((id: string, on: boolean) => {
    setFavourites((current) => {
      const next = new Set(current);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  const play = useCallback((id: string, on: boolean) => setPlayingId(on ? id : null), []);

  const clearFilters = () => {
    setTypes([]);
    setChars([]);
    setTempo([TEMPO_MIN, TEMPO_MAX]);
    setMusicalKey(ANY_KEY);
    setOnlyFavourites(false);
  };
  // Clearing removes the button that was pressed (it only shows while a filter is on): focus moves to a heading nearby.
  const clearFiltersFrom = (heading: 'sx-filters-title' | 'sx-results-title') => {
    clearFilters();
    requestAnimationFrame(() => document.getElementById(heading)?.focus());
  };
  const clearAll = () => {
    clearFilters();
    setQuery('');
    searchRef.current?.focus();
  };
  const runSearch = (text: string) => {
    setQuery(text);
    searchRef.current?.focus();
  };

  const chips: { key: string; label: string; remove: () => void }[] = [
    ...types.map((type) => ({ key: `type-${type}`, label: typePlurals[type], remove: () => setTypes((t) => t.filter((x) => x !== type)) })),
    ...chars.map((c) => ({ key: `char-${c}`, label: c, remove: () => setChars((x) => x.filter((y) => y !== c)) })),
    ...(tempoNarrowed(tempo) ? [{ key: 'tempo', label: `${tempo[0]} to ${tempo[1]} BPM`, remove: () => setTempo([TEMPO_MIN, TEMPO_MAX]) }] : []),
    ...(musicalKey !== ANY_KEY ? [{ key: 'key', label: musicalKey, remove: () => setMusicalKey(ANY_KEY) }] : []),
    ...(onlyFavourites ? [{ key: 'fav', label: 'Favourites', remove: () => setOnlyFavourites(false) }] : []),
  ];

  // Removing a chip takes its button away: focus moves to the next chip, or to the results heading.
  const chipList = useRef<HTMLUListElement>(null);
  const removeChip = (index: number, remove: () => void) => {
    remove();
    requestAnimationFrame(() => {
      const buttons = chipList.current?.querySelectorAll<HTMLButtonElement>('button[data-chip]');
      const next = buttons?.[Math.min(index, buttons.length - 1)];
      if (next) next.focus();
      else resultsRef.current?.querySelector<HTMLElement>('h2')?.focus();
    });
  };

  const showMore = () => {
    const next = Math.min(visible + PAGE, results.length);
    // Focus moves to the first new result, so keyboard users carry on where the list grew.
    const firstNew = visible;
    setVisible(next);
    setAnnouncement(`Showing ${next} of ${results.length} sounds.`);
    requestAnimationFrame(() => {
      resultsRef.current?.querySelectorAll<HTMLElement>('.sx-card-open')[firstNew]?.focus();
    });
  };

  const openDetails = (sound: Sound) => {
    setSelected(sound);
    setDetailsOpen(true);
  };

  const filterProps: FiltersProps = {
    types,
    onTypes: setTypes,
    typeCounts,
    chars,
    onChars: setChars,
    tempo,
    onTempo: setTempo,
    musicalKey,
    onKey: setMusicalKey,
    onlyFavourites,
    onOnlyFavourites: setOnlyFavourites,
    favouriteCount: favourites.size,
  };

  const readout = searching ? 'Seeking' : results.length === 0 ? 'No match' : `${results.length} found`;
  const summary = results.length === 0 ? 'No sounds found' : `${plural(results.length, 'sound', 'sounds')}`;

  return (
    <div className="sx-root sx-page">
      <header className="sx-masthead">
        <div className="sx-wrap sx-masthead-inner">
          <span className="sx-brand">
            <BrandMark className="sx-brand-mark" />
            Grainvault
          </span>
          <span className="sx-masthead-note">{sounds.length} sounds, all royalty-free and all made up</span>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="sx-main">
        <section className="sx-hero" aria-labelledby="sx-title">
          <div className="sx-wrap">
            <h1 id="sx-title" className="sx-title">
              Find the sound you hear in your head
            </h1>
            <p className="sx-lede">Search loops, one-shots, presets and kits by name, character, tempo, key or author.</p>

            <form
              role="search"
              aria-label="Sounds"
              className="sx-search"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <label htmlFor="sx-query" className="sx-sr-only">
                Search sounds
              </label>
              <div className="sx-field">
                <SearchIcon className="sx-field-icon" />
                <Input
                  ref={searchRef}
                  id="sx-query"
                  type="search"
                  size="lg"
                  className="sx-input"
                  placeholder="Try “dusty kick” or “90 bpm”"
                  autoComplete="off"
                  spellCheck={false}
                  enterKeyHint="search"
                  aria-describedby="sx-query-hint"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape' && query) {
                      event.preventDefault();
                      setQuery('');
                    }
                  }}
                />
                {query ? (
                  <button type="button" className="sx-clear" aria-label="Clear search" onClick={() => runSearch('')}>
                    <CloseIcon />
                  </button>
                ) : null}
              </div>
              <p id="sx-query-hint" className="sx-keys">
                Press <Kbd>/</Kbd> to search from anywhere, <Kbd>Esc</Kbd> to clear.
              </p>
            </form>

            <div className="sx-popular">
              <h2 className="sx-popular-title" id="sx-popular">
                Popular
              </h2>
              <ul className="sx-chips" role="list" aria-labelledby="sx-popular">
                {popularSearches.map((term) => (
                  <li key={term}>
                    <Button size="sm" variant="ghost" onClick={() => runSearch(term)}>
                      {term}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="sx-wrap sx-layout">
          <aside className="sx-aside" aria-labelledby="sx-filters-title">
            <Card.Root className="sx-panel">
              <Card.Header>
                <Card.Title render={<h2 id="sx-filters-title" tabIndex={-1} className="sx-focus-heading" />}>Filters</Card.Title>
                {chips.length > 0 ? (
                  <Card.Aside>
                    <Button size="sm" variant="ghost" onClick={() => clearFiltersFrom('sx-filters-title')}>
                      Reset
                    </Button>
                  </Card.Aside>
                ) : null}
              </Card.Header>
              <ScrollArea.Root className="sx-panel-scroll">
                <ScrollArea.Viewport aria-label="Filter controls" className="sx-panel-viewport">
                  <ScrollArea.Content>
                    <Filters {...filterProps} />
                  </ScrollArea.Content>
                </ScrollArea.Viewport>
                <ScrollArea.Scrollbar>
                  <ScrollArea.Thumb />
                </ScrollArea.Scrollbar>
              </ScrollArea.Root>
            </Card.Root>
          </aside>

          <section className="sx-results" aria-labelledby="sx-results-title" aria-busy={searching} ref={resultsRef}>
            <div className="sx-toolbar">
              <Card.Root variant="module" tone="ink" className="sx-readout">
                <DotMatrix text={readout} tone="yellow" decorative />
                <span className="sx-readout-leds" aria-hidden="true">
                  <span className="sx-readout-led">
                    <Led lit={searching} tone="warning" />
                    Busy
                  </span>
                  <span className="sx-readout-led">
                    <Led lit={!searching && results.length > 0} tone="success" />
                    Ready
                  </span>
                </span>
              </Card.Root>
              <div className="sx-summary">
                <h2 id="sx-results-title" className="sx-summary-title sx-focus-heading" tabIndex={-1}>
                  {searching ? 'Searching…' : summary}
                </h2>
                <p className="sx-summary-note">
                  {appliedQuery ? (
                    <>
                      for “<span className="sx-summary-query">{appliedQuery}</span>”
                    </>
                  ) : null}
                  {appliedQuery && chips.length > 0 ? ', ' : null}
                  {chips.length > 0 ? `${plural(chips.length, 'filter', 'filters')} on` : null}
                  {!appliedQuery && chips.length === 0 ? 'in the whole library' : null}
                </p>
              </div>
              <div className="sx-tools">
                <Drawer.Root swipeDirection="down" open={filtersOpen} onOpenChange={setFiltersOpen}>
                  <Drawer.Trigger render={<Button className="sx-filters-button" />}>
                    <SlidersIcon />
                    Filters
                    {chips.length > 0 ? <Badge tone="lilac">{chips.length}<span className="sx-sr-only"> on</span></Badge> : null}
                  </Drawer.Trigger>
                  <Drawer.Portal>
                    <Drawer.Backdrop />
                    <Drawer.Popup className="sx-root sx-sheet">
                      <Drawer.Title>Filters</Drawer.Title>
                      <Drawer.Description>Results update as you change a filter.</Drawer.Description>
                      <Filters {...filterProps} />
                      <Drawer.Actions>
                        <Button onClick={() => chips.length > 0 && clearFilters()}>
                          Reset
                        </Button>
                        <Drawer.Close render={<Button variant="primary" />}>{searching ? 'Show results' : `Show ${summary.toLowerCase()}`}</Drawer.Close>
                      </Drawer.Actions>
                    </Drawer.Popup>
                  </Drawer.Portal>
                </Drawer.Root>
                <Select.Root items={sortItems} value={sort} onValueChange={(value) => value && setSort(value)}>
                  <div className="sx-sort">
                    <Select.Label className="sx-sort-label">Sort</Select.Label>
                    <Select.Trigger size="sm" className="sx-sort-trigger">
                      <Select.Value />
                      <Select.Icon />
                    </Select.Trigger>
                  </div>
                  <Select.Popup>
                    {sortItems.map((item) => (
                      <Select.Item key={item.value} value={item.value}>
                        {item.label}
                      </Select.Item>
                    ))}
                  </Select.Popup>
                </Select.Root>
                <ToggleGroup
                  aria-label="Layout"
                  value={[view]}
                  onValueChange={(value) => {
                    const next = value[0];
                    if (next === 'grid' || next === 'list') setView(next);
                  }}
                >
                  <Toggle size="sm" value="grid" aria-label="Grid">
                    <GridIcon />
                  </Toggle>
                  <Toggle size="sm" value="list" aria-label="List">
                    <ListIcon />
                  </Toggle>
                </ToggleGroup>
              </div>
            </div>

            {chips.length > 0 ? (
              <div className="sx-active">
                <h3 className="sx-sr-only" id="sx-active-title">
                  Active filters
                </h3>
                <ul className="sx-chips" role="list" aria-labelledby="sx-active-title" ref={chipList}>
                  {chips.map((chip, index) => (
                    <li key={chip.key}>
                      <Button size="sm" data-chip="" className="sx-chip" onClick={() => removeChip(index, chip.remove)} aria-label={`Remove filter: ${chip.label}`}>
                        {chip.label}
                        <CloseIcon />
                      </Button>
                    </li>
                  ))}
                </ul>
                <Button size="sm" variant="ghost" onClick={() => clearFiltersFrom('sx-results-title')}>
                  Clear filters
                </Button>
              </div>
            ) : null}

            {searching ? (
              <div className="sx-grid" data-view={view}>
                {Array.from({ length: Math.min(6, Math.max(3, shown.length)) }, (_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : results.length === 0 ? (
              <Card.Root className="sx-empty">
                <div className="sx-empty-art" aria-hidden="true">
                  <DotMatrix text="?" tone="lilac" columns={13} rows={11} align="center" decorative />
                </div>
                <Card.Header>
                  <Card.Title render={<h3 />}>Nothing matches{appliedQuery ? ` “${appliedQuery}”` : ' these filters'}</Card.Title>
                  <Card.Description>
                    {chips.length > 0 ? 'Some filters may be too narrow. Remove one, or try one of these words:' : 'Check the spelling, use fewer words, or try one of these:'}
                  </Card.Description>
                </Card.Header>
                <Card.Body>
                  <ul className="sx-chips" role="list" aria-label="Suggested searches">
                    {popularSearches.map((term) => (
                      <li key={term}>
                        <Button size="sm" onClick={() => runSearch(term)}>
                          <SearchIcon />
                          {term}
                        </Button>
                      </li>
                    ))}
                  </ul>
                </Card.Body>
                <Card.Footer>
                  <Button size="sm" variant="primary" onClick={clearAll}>
                    Clear search and filters
                  </Button>
                </Card.Footer>
              </Card.Root>
            ) : (
              <>
                <ul className="sx-grid" data-view={view} role="list">
                  {shown.map((sound) => (
                    <li key={sound.id}>
                      <ResultCard
                        sound={sound}
                        words={words}
                        favourite={favourites.has(sound.id)}
                        onFavourite={(on) => setFavourite(sound.id, on)}
                        playing={playingId === sound.id}
                        onPlay={(on) => play(sound.id, on)}
                        onOpen={() => openDetails(sound)}
                      />
                    </li>
                  ))}
                </ul>
                <div className="sx-more">
                  <p className="sx-more-count">
                    Showing {shown.length} of {plural(results.length, 'sound', 'sounds')}
                  </p>
                  {shown.length < results.length ? (
                    <Button onClick={showMore}>Show {Math.min(PAGE, results.length - shown.length)} more</Button>
                  ) : null}
                </div>
              </>
            )}

            <p className="sx-sr-only" role="status">
              {announcement}
            </p>
          </section>
        </div>
      </main>

      <footer className="sx-footer">
        <div className="sx-wrap">
          <p>Grainvault is a made-up catalogue for this demo: every sound, author and figure is fictional, and auditions play no sound.</p>
        </div>
      </footer>

      <Drawer.Root swipeDirection="right" open={detailsOpen} onOpenChange={setDetailsOpen} onOpenChangeComplete={(open) => {
          if (open) return;
          setSelected(null);
          if (focusSearchOnClose.current) {
            focusSearchOnClose.current = false;
            searchRef.current?.focus();
          }
        }}
      >
        <Drawer.Portal>
          <Drawer.Backdrop />
          <Drawer.Popup className="sx-root sx-details">
            {selected ? (
              <Details
                sound={selected}
                favourite={favourites.has(selected.id)}
                onFavourite={(on) => setFavourite(selected.id, on)}
                playing={playingId === selected.id}
                onPlay={(on) => play(selected.id, on)}
                onSearchTag={(tag) => {
                  focusSearchOnClose.current = true;
                  setDetailsOpen(false);
                  setQuery(tag);
                }}
              />
            ) : null}
          </Drawer.Popup>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
}
