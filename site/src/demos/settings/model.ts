// The settings of Tinmoth, a fictional music workstation: what the page edits, its defaults, and the checks
// a save runs. Everything stays in the page's state; nothing is sent anywhere.

export type Accent = 'teal' | 'coral' | 'orange' | 'lilac';
export type Digest = 'daily' | 'weekly' | 'never';
export type MeterStyle = 'bar' | 'grille';
export type Keymap = 'mac' | 'pc';

export interface Settings {
  name: string;
  handle: string;
  email: string;
  role: string;
  bio: string;
  input: string;
  output: string;
  sampleRate: string;
  buffer: number;
  outputLevel: number;
  toneLevel: number;
  directMonitoring: boolean;
  paused: boolean;
  comments: boolean;
  mentions: boolean;
  invites: boolean;
  exports: boolean;
  digest: Digest;
  sound: boolean;
  desktop: boolean;
  accent: Accent;
  meterStyle: MeterStyle;
  peakHold: number;
  keymap: Keymap;
}

export const defaults: Settings = {
  name: 'Mira Okafor',
  handle: 'mira-okafor',
  email: 'mira@example.com',
  role: 'producer',
  bio: 'Producer and bass player. Late-night sessions, warm tape and too many synths.',
  input: 'box',
  output: 'box',
  sampleRate: '48000',
  buffer: 256,
  outputLevel: -6,
  toneLevel: -18,
  directMonitoring: true,
  paused: false,
  comments: true,
  mentions: true,
  invites: true,
  exports: false,
  digest: 'weekly',
  sound: true,
  desktop: false,
  accent: 'teal',
  meterStyle: 'bar',
  peakHold: 1.5,
  keymap: typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform) ? 'mac' : 'pc',
};

/** How many settings differ between two snapshots. */
export function countChanges(a: Settings, b: Settings): number {
  return (Object.keys(a) as (keyof Settings)[]).filter((key) => a[key] !== b[key]).length;
}

export const BIO_MAX = 160;

export type ProfileField = 'name' | 'handle' | 'email' | 'bio';
export type Errors = Partial<Record<ProfileField, string>>;

/** The profile checks a save runs; the page shows each message once its field was left or a save was tried. */
export function validate(settings: Settings): Errors {
  const errors: Errors = {};
  if (!settings.name.trim()) errors.name = 'Enter the name collaborators see.';
  if (!/^[a-z0-9-]{3,20}$/.test(settings.handle)) errors.handle = 'Use 3 to 20 lowercase letters, digits or hyphens.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email.trim())) errors.email = 'Enter an email address, like name@example.com.';
  if (settings.bio.length > BIO_MAX) errors.bio = `Shorten your bio to ${BIO_MAX} characters.`;
  return errors;
}

export const roles = [
  { value: 'producer', label: 'Producer' },
  { value: 'mix', label: 'Mix engineer' },
  { value: 'mastering', label: 'Mastering engineer' },
  { value: 'songwriter', label: 'Songwriter' },
  { value: 'session', label: 'Session musician' },
];

export const inputs = [
  { value: 'box', label: 'Tinmoth Box 4×4 (USB)' },
  { value: 'builtin', label: 'Built-in microphone' },
  { value: 'line', label: 'Line in 1–2' },
];

export const outputs = [
  { value: 'box', label: 'Tinmoth Box 4×4 (USB)' },
  { value: 'speakers', label: 'Built-in speakers' },
  { value: 'phones', label: 'Headphone out' },
];

export const buffers = [64, 128, 256, 512, 1024].map((value) => ({
  value,
  legend: String(value),
}));

/** Round-trip latency in milliseconds: one buffer in, one buffer out, plus the converters (a fixed 1.2 ms here). */
export function latency(buffer: number, sampleRate: string): number {
  return ((buffer * 2) / Number(sampleRate)) * 1000 + 1.2;
}

export const accents: { value: Accent; label: string; note: string }[] = [
  { value: 'teal', label: 'Teal', note: 'Calm' },
  { value: 'coral', label: 'Coral', note: 'Warm' },
  { value: 'orange', label: 'Orange', note: 'Loud' },
  { value: 'lilac', label: 'Lilac', note: 'Soft' },
];

/** Initials for the avatar: the first letter of the first two words of the name. */
export function initials(name: string): string {
  const letters = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0] ?? '')
    .join('');
  return letters.toUpperCase() || '?';
}

export interface Shortcut {
  action: string;
  keys: string[];
  where: string;
}

const MOD = { mac: '⌘', pc: 'Ctrl' } as const;
const ALT = { mac: '⌥', pc: 'Alt' } as const;
const SHIFT = { mac: '⇧', pc: 'Shift' } as const;

export function shortcuts(keymap: Keymap): Shortcut[] {
  const mod = MOD[keymap];
  const alt = ALT[keymap];
  const shift = SHIFT[keymap];
  return [
    { action: 'Play or stop', keys: ['Space'], where: 'Everywhere' },
    { action: 'Record', keys: ['R'], where: 'Arrange' },
    { action: 'Go to the start', keys: ['Home'], where: 'Everywhere' },
    { action: 'Loop the selection', keys: ['L'], where: 'Arrange' },
    {
      action: 'Split the clip at the playhead',
      keys: [mod, 'E'],
      where: 'Arrange',
    },
    { action: 'Duplicate', keys: [mod, 'D'], where: 'Arrange' },
    { action: 'Undo', keys: [mod, 'Z'], where: 'Everywhere' },
    { action: 'Redo', keys: [mod, shift, 'Z'], where: 'Everywhere' },
    { action: 'Mute the selected track', keys: ['M'], where: 'Mixer' },
    { action: 'Solo the selected track', keys: ['S'], where: 'Mixer' },
    { action: 'Open the mixer', keys: [alt, 'M'], where: 'Everywhere' },
    { action: 'Bounce the mix', keys: [mod, shift, 'B'], where: 'Everywhere' },
    { action: 'Save settings', keys: [mod, 'S'], where: 'Settings' },
  ];
}
