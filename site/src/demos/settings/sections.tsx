import {
  Alert,
  AlertDialog,
  Avatar,
  Button,
  Card,
  Checkbox,
  Fader,
  Field,
  Input,
  Kbd,
  Knob,
  Label,
  Led,
  LevelMeter,
  NativeSelect,
  Radio,
  RadioGroup,
  RotarySelector,
  Select,
  Slider,
  Switch,
  Table,
  Textarea,
  Toast,
  Toggle,
  ToggleGroup,
  TubeDigits,
} from 'fader-ui';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTheme } from '../../lib/theme.ts';
import { BarsIcon, GrilleIcon, MoonIcon, PlayIcon, SearchIcon, SunIcon } from './icons.tsx';
import {
  accents,
  BIO_MAX,
  buffers,
  initials,
  inputs,
  latency,
  outputs,
  roles,
  shortcuts,
  type Accent,
  type Digest,
  type Errors,
  type Keymap,
  type MeterStyle,
  type ProfileField,
  type Settings,
} from './model.ts';

export type SetSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => void;

interface SectionProps {
  settings: Settings;
  set: SetSetting;
}

/** A slider reports a number, or an array for a range: these controls have one thumb. */
const one = (value: number | readonly number[]) => (typeof value === 'number' ? value : (value[0] ?? 0));
const db = (value: number) => `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(value)} dB`;

/** The heading of a section's panel: its title (the panel's only h2) and one line about it. */
function PanelHead({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <header className="tm-panel-head">
      <h2 id={id}>{title}</h2>
      <p>{children}</p>
    </header>
  );
}

/** A labelled switch with a line of help below its label, laid out as one row of a settings list. */
function SwitchRow({
  label,
  description,
  checked,
  onChange,
  disabled,
  tone,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  tone: Accent;
}) {
  return (
    <Field.Root className="tm-switch-row" disabled={disabled}>
      <Field.Label>{label}</Field.Label>
      <Switch checked={checked} onCheckedChange={onChange} tone={tone} />
      <Field.Description>{description}</Field.Description>
    </Field.Root>
  );
}

/* ------------------------------------------------------------------ Profile */

export function ProfileSection({ settings, set, errors, onLeave }: SectionProps & { errors: Errors; onLeave: (field: ProfileField) => void }) {
  const left = BIO_MAX - settings.bio.length;
  return (
    <>
      <PanelHead id="tm-profile-title" title="Profile">
        How you appear to collaborators on shared sessions.
      </PanelHead>
      <Card.Root>
        <Card.Header>
          <Card.Title>Public profile</Card.Title>
          <Card.Description>Your name, handle and bio show on every session you join.</Card.Description>
        </Card.Header>
        <Card.Body className="tm-stack">
          <div className="tm-identity">
            <Avatar.Root size="lg" tone={settings.accent}>
              <Avatar.Fallback aria-hidden="true">{initials(settings.name)}</Avatar.Fallback>
            </Avatar.Root>
            <div>
              <p className="tm-identity-name">{settings.name.trim() || 'No name yet'}</p>
              <p className="tm-muted">@{settings.handle || 'handle'} · your initials take the accent you pick under Appearance.</p>
            </div>
          </div>
          <div className="tm-grid-2">
            <Field.Root invalid={Boolean(errors.name)}>
              <Field.Label>Display name</Field.Label>
              <Input
                id="tm-field-name"
                value={settings.name}
                autoComplete="name"
                onValueChange={(value) => set('name', value)}
                onBlur={() => onLeave('name')}
              />
              {errors.name && <Field.Error match>{errors.name}</Field.Error>}
            </Field.Root>
            <Field.Root invalid={Boolean(errors.handle)}>
              <Field.Label>Handle</Field.Label>
              <Input
                id="tm-field-handle"
                value={settings.handle}
                autoComplete="username"
                spellCheck={false}
                onValueChange={(value) => set('handle', value)}
                onBlur={() => onLeave('handle')}
              />
              {errors.handle ? (
                <Field.Error match>{errors.handle}</Field.Error>
              ) : (
                <Field.Description>Your address: tinmoth.example/@{settings.handle}</Field.Description>
              )}
            </Field.Root>
            <Field.Root invalid={Boolean(errors.email)}>
              <Field.Label>Email</Field.Label>
              <Input
                id="tm-field-email"
                type="email"
                value={settings.email}
                autoComplete="email"
                onValueChange={(value) => set('email', value)}
                onBlur={() => onLeave('email')}
              />
              {errors.email ? (
                <Field.Error match>{errors.email}</Field.Error>
              ) : (
                <Field.Description>Only for sign-in and the notifications you choose.</Field.Description>
              )}
            </Field.Root>
            <Field.Root>
              <Select.Root items={roles} value={settings.role} onValueChange={(value) => value && set('role', value)}>
                <Select.Label>Main role</Select.Label>
                <Select.Trigger>
                  <Select.Value />
                  <Select.Icon />
                </Select.Trigger>
                <Select.Popup>
                  {roles.map((role) => (
                    <Select.Item key={role.value} value={role.value}>
                      {role.label}
                    </Select.Item>
                  ))}
                </Select.Popup>
              </Select.Root>
              <Field.Description>Shown as a badge next to your name.</Field.Description>
            </Field.Root>
          </div>
          <Field.Root invalid={Boolean(errors.bio)}>
            <Field.Label>Bio</Field.Label>
            <Textarea id="tm-field-bio" value={settings.bio} rows={3} onValueChange={(value) => set('bio', value)} onBlur={() => onLeave('bio')} />
            {errors.bio ? (
              <Field.Error match>{errors.bio}</Field.Error>
            ) : (
              <Field.Description>{left < 0 ? `${-left} over the limit.` : left === 1 ? '1 character left.' : `${left} characters left.`}</Field.Description>
            )}
          </Field.Root>
        </Card.Body>
      </Card.Root>
    </>
  );
}

/* -------------------------------------------------------------------- Audio */

const SILENCE = -60;
const clampLevel = (value: number) => Math.max(SILENCE, Math.min(0, value));

interface Reading {
  left: number;
  right: number;
  peakLeft: number;
  peakRight: number;
}

/**
 * The test tone as the meters see it: the level both channels would read, with a small wobble while
 * motion is allowed (a steady reading otherwise), and the highest reading of the last `hold` seconds.
 */
function useTestSignal(playing: boolean, level: number, hold: number, reduced: boolean) {
  const [animated, setAnimated] = useState<Reading | null>(null);
  const history = useRef<{ t: number; left: number; right: number }[]>([]);
  const animate = playing && !reduced;

  useEffect(() => {
    if (!animate) return undefined;
    history.current = [];
    const tick = () => {
      const t = performance.now();
      const left = clampLevel(level + Math.sin(t / 170) * 1.6 + (Math.random() - 0.5) * 1.4);
      const right = clampLevel(level - 0.8 + Math.sin(t / 230 + 1) * 1.6 + (Math.random() - 0.5) * 1.4);
      history.current = [...history.current.filter((entry) => t - entry.t <= hold * 1000), { t, left, right }];
      const peakLeft = Math.max(...history.current.map((entry) => entry.left));
      const peakRight = Math.max(...history.current.map((entry) => entry.right));
      setAnimated({ left, right, peakLeft, peakRight });
    };
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 90);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [animate, level, hold]);

  if (!playing)
    return {
      left: SILENCE,
      right: SILENCE,
      peakLeft: SILENCE,
      peakRight: SILENCE,
    };
  const steady = {
    left: clampLevel(level),
    right: clampLevel(level - 0.8),
    peakLeft: clampLevel(level),
    peakRight: clampLevel(level - 0.8),
  };
  return animate ? (animated ?? steady) : steady;
}

const formatMeter = (value: number) => (value <= SILENCE ? 'Silent' : `${value < 0 ? '−' : ''}${Math.abs(Math.round(value))} dB`);

export function AudioSection({ settings, set, reducedMotion }: SectionProps & { reducedMotion: boolean }) {
  const [playing, setPlaying] = useState(false);
  const level = settings.toneLevel + settings.outputLevel;
  const reading = useTestSignal(playing, level, settings.peakHold, reducedMotion);
  const ms = latency(settings.buffer, settings.sampleRate);
  const clipping = playing && level > -6;
  const peaks = settings.peakHold > 0;

  return (
    <>
      <PanelHead id="tm-audio-title" title="Audio">
        The interface Tinmoth records from and plays to, and how hard it works.
      </PanelHead>

      <Card.Root>
        <Card.Header>
          <Card.Title>Devices</Card.Title>
          <Card.Description>Changes apply to the next session you open.</Card.Description>
        </Card.Header>
        <Card.Body className="tm-stack">
          <div className="tm-grid-2">
            <Field.Root>
              <Select.Root items={inputs} value={settings.input} onValueChange={(value) => value && set('input', value)}>
                <Select.Label>Input</Select.Label>
                <Select.Trigger>
                  <Select.Value />
                  <Select.Icon />
                </Select.Trigger>
                <Select.Popup>
                  {inputs.map((device) => (
                    <Select.Item key={device.value} value={device.value}>
                      {device.label}
                    </Select.Item>
                  ))}
                </Select.Popup>
              </Select.Root>
            </Field.Root>
            <Field.Root>
              <Select.Root items={outputs} value={settings.output} onValueChange={(value) => value && set('output', value)}>
                <Select.Label>Output</Select.Label>
                <Select.Trigger>
                  <Select.Value />
                  <Select.Icon />
                </Select.Trigger>
                <Select.Popup>
                  {outputs.map((device) => (
                    <Select.Item key={device.value} value={device.value}>
                      {device.label}
                    </Select.Item>
                  ))}
                </Select.Popup>
              </Select.Root>
            </Field.Root>
            <Field.Root>
              <Field.Label>Sample rate</Field.Label>
              <NativeSelect value={settings.sampleRate} onValueChange={(value) => set('sampleRate', String(value))}>
                <option value="44100">44.1 kHz</option>
                <option value="48000">48 kHz</option>
                <option value="96000">96 kHz</option>
              </NativeSelect>
              <Field.Description>48 kHz suits most music and video work.</Field.Description>
            </Field.Root>
          </div>
          <SwitchRow
            label="Direct monitoring"
            description="Hear your input straight from the interface, with no delay, while you record."
            checked={settings.directMonitoring}
            onChange={(checked) => set('directMonitoring', checked)}
            tone={settings.accent}
          />
        </Card.Body>
      </Card.Root>

      <div className="tm-audio-row">
        <Card.Root className="tm-buffer">
          <Card.Header>
            <Card.Title>Buffer size</Card.Title>
            <Card.Description>Smaller buffers answer faster; larger ones keep heavy sessions from crackling.</Card.Description>
          </Card.Header>
          <Card.Body className="tm-buffer-body">
            <RotarySelector label="Samples" positions={buffers} value={settings.buffer} onValueChange={(value) => set('buffer', value)} />
            <div className="tm-latency">
              <TubeDigits value={ms.toFixed(1).padStart(4, ' ')} valueText={`${ms.toFixed(1)} milliseconds`} label="Round trip, ms" />
              <p className="tm-muted">{ms < 10 ? 'Fine for playing live through effects.' : 'Noticeable when you play live; fine for mixing.'}</p>
            </div>
          </Card.Body>
        </Card.Root>

        <Card.Root variant="module" tone="ink" className="tm-monitor">
          <Card.Header>
            <Card.Title>Output check</Card.Title>
            <Card.Description>Play a steady tone to set a safe listening level.</Card.Description>
            <Card.Aside>
              <Led lit={playing} tone={clipping ? 'danger' : 'success'} label={playing ? (clipping ? 'Signal: clipping' : 'Signal: on') : 'Signal: off'} />
            </Card.Aside>
          </Card.Header>
          <Card.Body className="tm-monitor-body">
            <Fader.Root
              min={-48}
              max={6}
              step={1}
              value={settings.outputLevel}
              onValueChange={(value) => set('outputLevel', one(value))}
              formatValue={db}
              tone={settings.accent}
            >
              <Fader.Control>
                <Fader.Scale />
                <Fader.Track>
                  <Fader.Indicator />
                  <Fader.Thumb />
                </Fader.Track>
              </Fader.Control>
              <Fader.Label>Output</Fader.Label>
              <Fader.Value />
            </Fader.Root>
            <div className="tm-meters">
              {settings.meterStyle === 'bar' ? (
                <>
                  <LevelMeter
                    value={reading.left}
                    min={SILENCE}
                    max={0}
                    warning={-18}
                    danger={-6}
                    peak={peaks ? reading.peakLeft : undefined}
                    formatValue={formatMeter}
                    label="Left"
                  />
                  <LevelMeter
                    value={reading.right}
                    min={SILENCE}
                    max={0}
                    warning={-18}
                    danger={-6}
                    peak={peaks ? reading.peakRight : undefined}
                    formatValue={formatMeter}
                    label="Right"
                  />
                </>
              ) : (
                <LevelMeter variant="grille" value={Math.max(reading.left, reading.right)} min={SILENCE} max={0} formatValue={formatMeter} label="Level" />
              )}
            </div>
            <div className="tm-monitor-side">
              <Knob.Root min={-36} max={0} step={1} value={settings.toneLevel} onValueChange={(value) => set('toneLevel', value)} formatValue={db}>
                <Knob.Dial />
                <Knob.Label>Tone</Knob.Label>
                <Knob.Value />
              </Knob.Root>
              <Toggle pressed={playing} onPressedChange={setPlaying}>
                <PlayIcon />
                Test tone
              </Toggle>
            </div>
          </Card.Body>
          <Card.Footer>
            <p className="tm-monitor-status" role="status">
              {!playing ? 'Tone off.' : clipping ? 'Clipping: lower the tone or the output.' : level > -18 ? 'Loud but clean.' : 'A comfortable level.'}
            </p>
          </Card.Footer>
        </Card.Root>
      </div>
    </>
  );
}

/* ------------------------------------------------------------ Notifications */

export function NotificationsSection({ settings, set }: SectionProps) {
  const off = settings.paused;
  return (
    <>
      <PanelHead id="tm-notifications-title" title="Notifications">
        What Tinmoth tells you about, and how.
      </PanelHead>

      <Card.Root>
        <Card.Body>
          <SwitchRow
            label="Pause all notifications"
            description={off ? 'Paused: nothing reaches you until you turn this off.' : 'For deadlines and holidays. Your choices below are kept.'}
            checked={off}
            onChange={(checked) => set('paused', checked)}
            tone={settings.accent}
          />
        </Card.Body>
      </Card.Root>

      <Card.Root>
        <Card.Header>
          <Card.Title>Email me when</Card.Title>
          <Card.Description>Sent to {settings.email || 'your email address'}.</Card.Description>
        </Card.Header>
        <Card.Body className="tm-list">
          <SwitchRow
            label="Someone comments on a track"
            description="A comment on any track or take you own."
            checked={settings.comments}
            onChange={(c) => set('comments', c)}
            disabled={off}
            tone={settings.accent}
          />
          <SwitchRow
            label="Someone mentions you"
            description="An @mention in a comment or a session note."
            checked={settings.mentions}
            onChange={(c) => set('mentions', c)}
            disabled={off}
            tone={settings.accent}
          />
          <SwitchRow
            label="You are invited to a session"
            description="With a link to open it, or to say no."
            checked={settings.invites}
            onChange={(c) => set('invites', c)}
            disabled={off}
            tone={settings.accent}
          />
          <SwitchRow
            label="An export finishes"
            description="Bounces and stems that take longer than a minute."
            checked={settings.exports}
            onChange={(c) => set('exports', c)}
            disabled={off}
            tone={settings.accent}
          />
        </Card.Body>
      </Card.Root>

      <div className="tm-grid-2 tm-grid-cards">
        <Card.Root>
          <Card.Header>
            <Card.Title id="tm-digest-title">Activity summary</Card.Title>
            <Card.Description>One email with everything that happened on your sessions.</Card.Description>
          </Card.Header>
          <Card.Body>
            <RadioGroup
              aria-labelledby="tm-digest-title"
              value={settings.digest}
              onValueChange={(value) => set('digest', value as Digest)}
              disabled={off}
              className="tm-radios"
            >
              <Label>
                <Radio value="daily" />
                Every morning
              </Label>
              <Label>
                <Radio value="weekly" />
                Monday mornings
              </Label>
              <Label>
                <Radio value="never" />
                Never
              </Label>
            </RadioGroup>
          </Card.Body>
        </Card.Root>

        <Card.Root>
          <Card.Header>
            <Card.Title>In the app</Card.Title>
            <Card.Description>While Tinmoth is open.</Card.Description>
          </Card.Header>
          <Card.Body className="tm-checks">
            <Label>
              <Checkbox checked={settings.sound} onCheckedChange={(checked) => set('sound', checked)} disabled={off} />
              Play a chime when an export finishes
            </Label>
            <Label>
              <Checkbox checked={settings.desktop} onCheckedChange={(checked) => set('desktop', checked)} disabled={off} />
              Show desktop notifications
            </Label>
          </Card.Body>
        </Card.Root>
      </div>
    </>
  );
}

/* --------------------------------------------------------------- Appearance */

export function AppearanceSection({ settings, set }: SectionProps) {
  const [theme, setTheme] = useTheme();
  return (
    <>
      <PanelHead id="tm-appearance-title" title="Appearance">
        Light or dark, your accent colour, and how meters draw.
      </PanelHead>

      <Card.Root>
        <Card.Header>
          <Card.Title id="tm-theme-title">Theme</Card.Title>
          <Card.Description>Applies straight away on this device, without saving. The demo bar’s Dark toggle does the same.</Card.Description>
        </Card.Header>
        <Card.Body>
          <ToggleGroup aria-labelledby="tm-theme-title" value={[theme]} onValueChange={(value) => value[0] && setTheme(value[0] as 'light' | 'dark')}>
            <Toggle value="light">
              <SunIcon />
              Light
            </Toggle>
            <Toggle value="dark">
              <MoonIcon />
              Dark
            </Toggle>
          </ToggleGroup>
        </Card.Body>
      </Card.Root>

      <Card.Root>
        <Card.Header>
          <Card.Title id="tm-accent-title">Accent</Card.Title>
          <Card.Description>Colours your switches, faders, sliders and avatar.</Card.Description>
        </Card.Header>
        <Card.Body>
          <RadioGroup
            aria-labelledby="tm-accent-title"
            value={settings.accent}
            onValueChange={(value) => set('accent', value as Accent)}
            className="tm-accents"
          >
            {accents.map((accent) => (
              <Label key={accent.value} className="tm-accent">
                <Card.Root variant="module" tone={accent.value} render={<span />} className="tm-accent-panel">
                  <Radio value={accent.value} />
                  <span className="tm-accent-name">{accent.label}</span>
                  <span className="tm-accent-note">{accent.note}</span>
                </Card.Root>
              </Label>
            ))}
          </RadioGroup>
        </Card.Body>
      </Card.Root>

      <Card.Root>
        <Card.Header>
          <Card.Title>Meters</Card.Title>
          <Card.Description>Try them with the output check under Audio.</Card.Description>
        </Card.Header>
        <Card.Body className="tm-grid-2">
          {/* A toggle group is not a labelable control, so its visible name is plain text it points to. */}
          <div className="tm-group">
            <span id="tm-meter-style" className="tm-group-label">
              Style
            </span>
            <ToggleGroup
              className="tm-segmented"
              aria-labelledby="tm-meter-style"
              value={[settings.meterStyle]}
              onValueChange={(value) => value[0] && set('meterStyle', value[0] as MeterStyle)}
            >
              <Toggle value="bar">
                <BarsIcon />
                Bars
              </Toggle>
              <Toggle value="grille">
                <GrilleIcon />
                Grille
              </Toggle>
            </ToggleGroup>
          </div>
          <Slider.Root
            min={0}
            max={3}
            step={0.5}
            value={settings.peakHold}
            onValueChange={(value) => set('peakHold', one(value))}
            formatValue={(value) => (value === 0 ? 'Off' : `${value} s`)}
            tone={settings.accent}
            disabled={settings.meterStyle === 'grille'}
            className="tm-slider"
          >
            <Slider.Label>Peak hold</Slider.Label>
            <Slider.Value />
            <Slider.Control>
              <Slider.Track>
                <Slider.Indicator />
                <Slider.Thumb />
              </Slider.Track>
            </Slider.Control>
          </Slider.Root>
        </Card.Body>
      </Card.Root>
    </>
  );
}

/* ---------------------------------------------------------------- Shortcuts */

export function ShortcutsSection({ settings, set }: SectionProps) {
  const [query, setQuery] = useState('');
  const all = shortcuts(settings.keymap);
  const needle = query.trim().toLowerCase();
  const rows = needle ? all.filter((s) => `${s.action} ${s.where}`.toLowerCase().includes(needle)) : all;
  return (
    <>
      <PanelHead id="tm-shortcuts-title" title="Shortcuts">
        The keys that keep your hands off the mouse.
      </PanelHead>
      <div className="tm-grid-2">
        <Field.Root>
          <Field.Label>Find a shortcut</Field.Label>
          <div className="tm-search">
            <SearchIcon />
            <Input type="search" value={query} onValueChange={setQuery} placeholder="Record, undo, mixer…" />
          </div>
        </Field.Root>
        <Field.Root>
          <Field.Label>Keyboard</Field.Label>
          <NativeSelect value={settings.keymap} onValueChange={(value) => set('keymap', value as Keymap)}>
            <option value="mac">Mac</option>
            <option value="pc">Windows and Linux</option>
          </NativeSelect>
        </Field.Root>
      </div>
      <Table.Root>
        <Table.Caption>{needle ? `${rows.length} of ${all.length} shortcuts match “${query.trim()}”` : `${all.length} shortcuts`}</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>Action</Table.Head>
            <Table.Head>Keys</Table.Head>
            <Table.Head>Where</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((shortcut) => (
            <Table.Row key={shortcut.action}>
              <Table.Cell>{shortcut.action}</Table.Cell>
              <Table.Cell>
                <span className="tm-keys">
                  {shortcut.keys.map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </span>
              </Table.Cell>
              <Table.Cell>
                <span className="tm-muted">{shortcut.where}</span>
              </Table.Cell>
            </Table.Row>
          ))}
          {rows.length === 0 && (
            <Table.Row>
              <Table.Cell colSpan={3}>No shortcut matches “{query.trim()}”. Try a shorter word.</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table.Root>
    </>
  );
}

/* ------------------------------------------------------------------- Danger */

const inThirtyDays = () =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(Date.now() + 30 * 24 * 3600 * 1000));

/** `handle` is the saved one: a draft edit must not change what the delete dialog asks for. `deletion` lives in the page, since hidden tab panels unmount. */
export function DangerSection({
  handle,
  deletion,
  setDeletion,
  onReset,
}: {
  handle: string;
  deletion: string | null;
  setDeletion: (date: string | null) => void;
  onReset: () => void;
}) {
  const { add } = Toast.useManager();
  const [confirm, setConfirm] = useState('');

  return (
    <>
      <PanelHead id="tm-danger-title" title="Danger zone">
        Actions that are hard or impossible to take back. Each one asks first.
      </PanelHead>

      {deletion && (
        <Alert.Root tone="warning">
          <Alert.Title>Your account will be deleted on {deletion}</Alert.Title>
          <Alert.Description>
            Until then you can still sign in and change your mind.{' '}
            <Button
              size="sm"
              onClick={() => {
                setDeletion(null);
                // The button goes away with the alert: hand the focus to the action it undid.
                requestAnimationFrame(() => document.getElementById('tm-delete-account')?.focus());
                add({
                  type: 'success',
                  title: 'Deletion cancelled',
                  description: 'Your account and sessions stay as they are.',
                });
              }}
            >
              Keep my account
            </Button>
          </Alert.Description>
        </Alert.Root>
      )}

      <Card.Root className="tm-danger">
        <Card.Body className="tm-danger-list">
          <div className="tm-danger-row">
            <div>
              <h3>Reset settings</h3>
              <p className="tm-muted">Puts every setting on this page back to its default. Nothing changes until you save.</p>
            </div>
            <AlertDialog.Root>
              <AlertDialog.Trigger render={<Button />}>Reset settings</AlertDialog.Trigger>
              <AlertDialog.Portal>
                <AlertDialog.Backdrop />
                <AlertDialog.Popup>
                  <AlertDialog.Title>Reset every setting?</AlertDialog.Title>
                  <AlertDialog.Description>
                    Your profile, audio, notification, accent and meter choices go back to their defaults. The theme stays as it is. You can still discard this
                    before saving.
                  </AlertDialog.Description>
                  <AlertDialog.Actions>
                    <AlertDialog.Close render={<Button />}>Cancel</AlertDialog.Close>
                    <AlertDialog.Close
                      render={<Button variant="destructive" />}
                      onClick={() => {
                        onReset();
                        add({
                          title: 'Defaults restored',
                          description: 'Save to keep them, or discard to go back.',
                        });
                      }}
                    >
                      Reset settings
                    </AlertDialog.Close>
                  </AlertDialog.Actions>
                </AlertDialog.Popup>
              </AlertDialog.Portal>
            </AlertDialog.Root>
          </div>

          <div className="tm-danger-row">
            <div>
              <h3>Sign out everywhere</h3>
              <p className="tm-muted">Ends your sessions on your 3 other devices. This browser stays signed in.</p>
            </div>
            <AlertDialog.Root>
              <AlertDialog.Trigger render={<Button />}>Sign out others</AlertDialog.Trigger>
              <AlertDialog.Portal>
                <AlertDialog.Backdrop />
                <AlertDialog.Popup>
                  <AlertDialog.Title>Sign out of 3 devices?</AlertDialog.Title>
                  <AlertDialog.Description>
                    Unsaved work on those devices is kept as a draft. You will need your password to sign in there again.
                  </AlertDialog.Description>
                  <AlertDialog.Actions>
                    <AlertDialog.Close render={<Button />}>Cancel</AlertDialog.Close>
                    <AlertDialog.Close
                      render={<Button variant="destructive" />}
                      onClick={() =>
                        add({
                          type: 'success',
                          title: 'Signed out of 3 devices',
                          description: 'Only this browser is signed in now.',
                        })
                      }
                    >
                      Sign out
                    </AlertDialog.Close>
                  </AlertDialog.Actions>
                </AlertDialog.Popup>
              </AlertDialog.Portal>
            </AlertDialog.Root>
          </div>

          <div className="tm-danger-row">
            <div>
              <h3>Delete account</h3>
              <p className="tm-muted">Removes your profile and every session you own after 30 days. Sessions shared with you stay with their owners.</p>
            </div>
            <AlertDialog.Root onOpenChange={(open) => open && setConfirm('')}>
              <AlertDialog.Trigger id="tm-delete-account" render={<Button variant="destructive" disabled={deletion !== null} />}>
                Delete account
              </AlertDialog.Trigger>
              <AlertDialog.Portal>
                <AlertDialog.Backdrop />
                <AlertDialog.Popup>
                  <AlertDialog.Title>Delete your account?</AlertDialog.Title>
                  <AlertDialog.Description>
                    Your 14 sessions and their recordings will be deleted in 30 days. To confirm, type your handle, <strong>{handle}</strong>.
                  </AlertDialog.Description>
                  <Field.Root className="tm-confirm">
                    <Field.Label>Your handle</Field.Label>
                    <Input value={confirm} onValueChange={setConfirm} autoComplete="off" spellCheck={false} />
                  </Field.Root>
                  <AlertDialog.Actions>
                    <AlertDialog.Close render={<Button />}>Cancel</AlertDialog.Close>
                    <AlertDialog.Close
                      render={<Button variant="destructive" disabled={confirm.trim() === '' || confirm.trim() !== handle} />}
                      onClick={() => {
                        const date = inThirtyDays();
                        setDeletion(date);
                        add({
                          type: 'warning',
                          title: 'Account deletion scheduled',
                          description: `Everything goes on ${date}. You can cancel until then.`,
                        });
                      }}
                    >
                      Delete account
                    </AlertDialog.Close>
                  </AlertDialog.Actions>
                </AlertDialog.Popup>
              </AlertDialog.Portal>
            </AlertDialog.Root>
          </div>
        </Card.Body>
      </Card.Root>
    </>
  );
}
