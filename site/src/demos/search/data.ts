// Grainvault is a fictional sound library: every sound, author and figure below is made up for this demo.

export type SoundType = 'loop' | 'one-shot' | 'preset' | 'kit';

export interface Sound {
  id: string;
  name: string;
  type: SoundType;
  /** Character words, lower case; the first one is the sound's main character. */
  tags: string[];
  /** Tempo in beats per minute, for sounds that have one. */
  bpm?: number;
  /** Musical key, for tonal sounds. */
  key?: string;
  author: string;
  /** Length or size, as shown: `0:08`, `16 pads`, `8 macros`. */
  size: string;
  /** Day it was added, `YYYY-MM-DD`. */
  added: string;
  downloads: number;
  description: string;
}

export const typeLabels: Record<SoundType, string> = {
  loop: 'Loop',
  'one-shot': 'One-shot',
  preset: 'Preset',
  kit: 'Kit',
};

/** Each type's accent: the badge, the waveform and the stripe on its card. The badge always says the type in words. */
export const typeTones: Record<SoundType, 'teal' | 'coral' | 'lilac' | 'orange'> = {
  loop: 'teal',
  'one-shot': 'coral',
  preset: 'lilac',
  kit: 'orange',
};

export const characters = ['warm', 'dark', 'bright', 'dusty', 'punchy', 'airy', 'gritty', 'wide'] as const;

export const keys = ['C major', 'D minor', 'E minor', 'F major', 'F♯ minor', 'G major', 'A minor', 'B♭ major'] as const;

export const popularSearches = ['kick', 'tape', 'pad', 'vinyl', '90 bpm', 'field'] as const;

export const sounds: Sound[] = [
  // Loops
  { id: 'lp-01', name: 'Harbour drums', type: 'loop', tags: ['dusty', 'punchy', 'vinyl'], bpm: 90, author: 'Low Tide Audio', size: '0:16', added: '2026-11-28', downloads: 4820, description: 'A laid-back break with a soft kick and a snare that sits behind the beat.' },
  { id: 'lp-02', name: 'Copper bassline', type: 'loop', tags: ['warm', 'analog'], bpm: 98, key: 'A minor', author: 'Ferro Lane', size: '0:08', added: '2026-12-14', downloads: 2210, description: 'A round, slightly overdriven bass that walks between the root and the fifth.' },
  { id: 'lp-03', name: 'Night shift hats', type: 'loop', tags: ['bright', 'punchy'], bpm: 124, author: 'Quiet Static', size: '0:08', added: '2026-10-02', downloads: 3105, description: 'Tight closed hats with an open hat on every fourth beat.' },
  { id: 'lp-04', name: 'Glasshouse arp', type: 'loop', tags: ['bright', 'airy', 'glassy'], bpm: 120, key: 'E minor', author: 'Oto Workshop', size: '0:16', added: '2026-12-20', downloads: 1760, description: 'A sixteenth-note arpeggio with long, shimmering repeats.' },
  { id: 'lp-05', name: 'Tape choir', type: 'loop', tags: ['warm', 'airy', 'tape'], bpm: 72, key: 'F major', author: 'Kiln & Coil', size: '0:32', added: '2026-09-17', downloads: 2890, description: 'Voices bounced to cassette and slowed down, with gentle wow and flutter.' },
  { id: 'lp-06', name: 'Rust belt groove', type: 'loop', tags: ['gritty', 'punchy'], bpm: 96, author: 'Ferro Lane', size: '0:08', added: '2026-08-30', downloads: 3950, description: 'A crunchy drum loop squeezed through a broken compressor.' },
  { id: 'lp-07', name: 'Lantern keys', type: 'loop', tags: ['warm', 'dusty', 'vinyl'], bpm: 84, key: 'D minor', author: 'Low Tide Audio', size: '0:16', added: '2026-12-03', downloads: 2475, description: 'Electric piano chords with a crackle bed and a slow tremolo.' },
  { id: 'lp-08', name: 'Undertow pulse', type: 'loop', tags: ['dark', 'wide'], bpm: 128, key: 'F♯ minor', author: 'Quiet Static', size: '0:08', added: '2026-11-11', downloads: 1630, description: 'A filtered synth pulse that opens up over eight bars.' },
  { id: 'lp-09', name: 'Market percussion', type: 'loop', tags: ['bright', 'field'], bpm: 110, author: 'Nadia Ruel', size: '0:16', added: '2026-07-21', downloads: 1288, description: 'Shakers, wood blocks and hand claps recorded in a covered market.' },
  { id: 'lp-10', name: 'Slow orbit pad', type: 'loop', tags: ['airy', 'wide', 'dark'], bpm: 70, key: 'C major', author: 'Oto Workshop', size: '0:32', added: '2026-10-25', downloads: 2033, description: 'A pad that drifts between two chords with a slow stereo sweep.' },
  { id: 'lp-11', name: 'Breakwater break', type: 'loop', tags: ['punchy', 'dusty', 'tape'], bpm: 92, author: 'Hollis Gray', size: '0:08', added: '2026-12-22', downloads: 980, description: 'A busy break with ghost notes, saturated on a reel-to-reel.' },
  { id: 'lp-12', name: 'Static garden', type: 'loop', tags: ['gritty', 'airy', 'field'], bpm: 80, author: 'Nadia Ruel', size: '0:32', added: '2026-06-14', downloads: 870, description: 'Birdsong under a layer of radio hiss and crackle.' },
  { id: 'lp-13', name: 'Mainline guitar', type: 'loop', tags: ['warm', 'bright'], bpm: 104, key: 'G major', author: 'Kiln & Coil', size: '0:16', added: '2026-11-02', downloads: 1915, description: 'A clean, muted guitar figure with a little spring reverb.' },
  { id: 'lp-14', name: 'Coldframe bass', type: 'loop', tags: ['dark', 'gritty'], bpm: 140, key: 'E minor', author: 'Quiet Static', size: '0:08', added: '2026-12-09', downloads: 2640, description: 'A sliding sub bass with a distorted top layer.' },
  { id: 'lp-15', name: 'Paper lanterns', type: 'loop', tags: ['airy', 'bright', 'glassy'], bpm: 88, key: 'B♭ major', author: 'Oto Workshop', size: '0:16', added: '2026-09-05', downloads: 1402, description: 'Plucked mallets in a wide room, with a soft swing.' },
  { id: 'lp-16', name: 'Ferry engine rhythm', type: 'loop', tags: ['dark', 'field', 'gritty'], bpm: 100, author: 'Hollis Gray', size: '0:16', added: '2026-08-12', downloads: 760, description: 'The rhythm of an old ferry engine, cut and looped into a groove.' },
  // One-shots
  { id: 'os-01', name: 'Felt kick', type: 'one-shot', tags: ['warm', 'punchy'], author: 'Low Tide Audio', size: '0:01', added: '2026-12-18', downloads: 6120, description: 'A short, round kick with a soft beater click.' },
  { id: 'os-02', name: 'Cardboard snare', type: 'one-shot', tags: ['dusty', 'punchy', 'vinyl'], author: 'Hollis Gray', size: '0:01', added: '2026-10-30', downloads: 4310, description: 'A dry snare with a papery body and a short tail.' },
  { id: 'os-03', name: 'Boiler room kick', type: 'one-shot', tags: ['dark', 'punchy', 'gritty'], author: 'Quiet Static', size: '0:01', added: '2026-11-19', downloads: 5280, description: 'A long, distorted kick for heavy grooves.' },
  { id: 'os-04', name: 'Chime stab', type: 'one-shot', tags: ['bright', 'glassy'], key: 'C major', author: 'Oto Workshop', size: '0:02', added: '2026-12-01', downloads: 1190, description: 'A bell-like chord stab with a quick decay.' },
  { id: 'os-05', name: 'Door slam clap', type: 'one-shot', tags: ['punchy', 'field'], author: 'Nadia Ruel', size: '0:01', added: '2026-07-08', downloads: 2050, description: 'A clap layered with a heavy door, for a big backbeat.' },
  { id: 'os-06', name: 'Rain on tin', type: 'one-shot', tags: ['airy', 'field', 'wide'], author: 'Nadia Ruel', size: '0:06', added: '2026-09-29', downloads: 1475, description: 'A short burst of rain on a tin roof, recorded in stereo.' },
  { id: 'os-07', name: 'Tape stop riser', type: 'one-shot', tags: ['gritty', 'tape'], author: 'Kiln & Coil', size: '0:04', added: '2026-11-24', downloads: 2730, description: 'A tape machine winding down, reversed into a riser.' },
  { id: 'os-08', name: 'Rimshot, room', type: 'one-shot', tags: ['bright', 'dusty'], author: 'Hollis Gray', size: '0:01', added: '2026-08-04', downloads: 1840, description: 'A rimshot with plenty of small-room reflections.' },
  { id: 'os-09', name: 'Sub drop', type: 'one-shot', tags: ['dark', 'wide'], key: 'A minor', author: 'Ferro Lane', size: '0:03', added: '2026-12-11', downloads: 3360, description: 'A falling sine sub for transitions.' },
  { id: 'os-10', name: 'Vinyl crackle kick', type: 'one-shot', tags: ['dusty', 'warm', 'vinyl'], author: 'Low Tide Audio', size: '0:01', added: '2026-10-15', downloads: 3890, description: 'A soft kick sampled from an old record, crackle included.' },
  { id: 'os-11', name: 'Bottle blow', type: 'one-shot', tags: ['airy', 'warm', 'field'], key: 'F major', author: 'Nadia Ruel', size: '0:02', added: '2026-06-27', downloads: 690, description: 'A breathy tone made by blowing across a glass bottle.' },
  { id: 'os-12', name: 'Metal shaker', type: 'one-shot', tags: ['bright', 'gritty'], author: 'Ferro Lane', size: '0:01', added: '2026-11-06', downloads: 1230, description: 'A shaker made from a tin of screws.' },
  // Presets
  { id: 'pr-01', name: 'Velvet strings', type: 'preset', tags: ['warm', 'wide'], author: 'Kiln & Coil', size: '8 macros', added: '2026-12-16', downloads: 2560, description: 'A slow ensemble patch; the mod wheel adds bow noise.' },
  { id: 'pr-02', name: 'Neon lead', type: 'preset', tags: ['bright', 'punchy'], author: 'Quiet Static', size: '6 macros', added: '2026-10-08', downloads: 3015, description: 'A cutting saw lead with glide and a short delay.' },
  { id: 'pr-03', name: 'Cellar organ', type: 'preset', tags: ['dark', 'warm', 'dusty'], author: 'Hollis Gray', size: '4 macros', added: '2026-09-12', downloads: 1385, description: 'A drawbar organ through a small, tired speaker.' },
  { id: 'pr-04', name: 'Ice field pad', type: 'preset', tags: ['airy', 'glassy', 'wide'], author: 'Oto Workshop', size: '8 macros', added: '2026-12-21', downloads: 1045, description: 'A shimmering pad with frozen reverb tails.' },
  { id: 'pr-05', name: 'Rubber bass', type: 'preset', tags: ['punchy', 'warm'], author: 'Ferro Lane', size: '5 macros', added: '2026-11-15', downloads: 2780, description: 'A bouncy, filtered bass with a snappy envelope.' },
  { id: 'pr-06', name: 'Broken radio keys', type: 'preset', tags: ['gritty', 'dusty', 'tape'], author: 'Kiln & Coil', size: '6 macros', added: '2026-08-21', downloads: 1590, description: 'Keys with a band-limited, crackling radio tone.' },
  { id: 'pr-07', name: 'Deep current', type: 'preset', tags: ['dark', 'wide'], author: 'Quiet Static', size: '7 macros', added: '2026-10-19', downloads: 1920, description: 'A slowly evolving drone for underscores.' },
  { id: 'pr-08', name: 'Plucked glass', type: 'preset', tags: ['bright', 'glassy'], author: 'Oto Workshop', size: '4 macros', added: '2026-07-30', downloads: 1110, description: 'A short, metallic pluck with a sparkling top end.' },
  { id: 'pr-09', name: 'Sunday brass', type: 'preset', tags: ['warm', 'bright'], author: 'Low Tide Audio', size: '6 macros', added: '2026-11-30', downloads: 1350, description: 'A soft brass section that swells with velocity.' },
  { id: 'pr-10', name: 'Grit engine', type: 'preset', tags: ['gritty', 'dark', 'punchy'], author: 'Ferro Lane', size: '8 macros', added: '2026-12-05', downloads: 2240, description: 'An aggressive bass with a bit-crusher on the last macro.' },
  // Kits
  { id: 'kt-01', name: 'Basement kit', type: 'kit', tags: ['dusty', 'warm', 'vinyl'], bpm: 88, author: 'Low Tide Audio', size: '16 pads', added: '2026-12-12', downloads: 5040, description: 'Sixteen dusty drums for slow, heavy beats.' },
  { id: 'kt-02', name: 'Workshop kit', type: 'kit', tags: ['gritty', 'field', 'punchy'], bpm: 100, author: 'Nadia Ruel', size: '16 pads', added: '2026-09-24', downloads: 2120, description: 'Hammers, saws and clamps tuned into a drum kit.' },
  { id: 'kt-03', name: 'Strobe kit', type: 'kit', tags: ['bright', 'punchy'], bpm: 126, author: 'Quiet Static', size: '16 pads', added: '2026-11-08', downloads: 4475, description: 'Crisp, drum-machine-style hits for four-on-the-floor.' },
  { id: 'kt-04', name: 'Cassette kit', type: 'kit', tags: ['warm', 'tape', 'dusty'], bpm: 92, author: 'Kiln & Coil', size: '12 pads', added: '2026-10-11', downloads: 2985, description: 'An acoustic kit dubbed three times on cassette.' },
  { id: 'kt-05', name: 'Night bus kit', type: 'kit', tags: ['dark', 'wide'], bpm: 140, author: 'Hollis Gray', size: '16 pads', added: '2026-12-19', downloads: 1670, description: 'Deep kicks and long snares for half-time grooves.' },
  { id: 'kt-06', name: 'Kitchen kit', type: 'kit', tags: ['bright', 'field'], bpm: 110, author: 'Nadia Ruel', size: '12 pads', added: '2026-08-16', downloads: 1205, description: 'Pans, glasses and a cutting board, recorded close.' },
];
