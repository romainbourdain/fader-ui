import { Button, ChannelStrip, DotMatrix, Fader, Keycap, Knob, LedChase, LevelMeter, Tabs } from 'fader-ui';
import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { icons } from './icons.tsx';

function Mode({ title, children, aside }: { title: string; children: ReactNode; aside: ReactNode }) {
  return (
    <div className="lp-mode">
      <div className="lp-mode-text">
        <h3 className="lp-h3">{title}</h3>
        {children}
      </div>
      <div className="lp-mode-stage">{aside}</div>
    </div>
  );
}

const initialSteps = [true, false, false, true, false, true, false, false];

/** Eight steps you switch on and off; Play runs a light along them until you stop it. */
function Sequence() {
  const [steps, setSteps] = useState(initialSteps);
  const [running, setRunning] = useState(false);
  const count = steps.filter(Boolean).length;
  return (
    <Mode
      title="Sequence"
      aside={
        <div className="lp-sequence">
          <div className="lp-sequence-head">
            <LedChase count={8} lit={running} continuous tone="success" className="lp-sequence-chase" label={running ? 'Sequence playing' : 'Sequence stopped'} />
            <Button size="sm" variant={running ? 'secondary' : 'primary'} onClick={() => setRunning((on) => !on)}>
              {running ? 'Stop' : 'Play'}
            </Button>
          </div>
          <div className="lp-sequence-steps" role="group" aria-label="Steps">
            {steps.map((on, i) => (
              <Keycap
                key={i}
                tone={i % 4 === 0 ? 'coral' : 'cream'}
                aria-label={`Step ${i + 1}`}
                pressed={on}
                onPressedChange={(next) => setSteps((current) => current.map((s, j) => (j === i ? next : s)))}
              >
                {i + 1}
              </Keycap>
            ))}
          </div>
          <p className="lp-caption lp-sequence-count" aria-live="polite">
            {count} of 8 steps on
          </p>
        </div>
      }
    >
      <p className="lp-muted">Tap a step to place a hit, tap it again to clear it. Every track keeps its own length, so a three-step hat against a four-step kick turns into a groove that never quite repeats.</p>
      <ul className="lp-ticks">
        <li>
          {icons.check}Up to 64 steps per track
        </li>
        <li>
          {icons.check}Swing and nudge per step
        </li>
        <li>
          {icons.check}Chance and ratchets on any hit
        </li>
      </ul>
    </Mode>
  );
}

const macros = [
  { name: 'Cutoff', short: 'Cut', start: 64 },
  { name: 'Resonance', short: 'Res', start: 30 },
  { name: 'Drive', short: 'Drv', start: 45 },
  { name: 'Space', short: 'Spc', start: 20 },
];

const wideQuery = '(width >= 40rem)';
const subscribeWide = (listener: () => void) => {
  const media = window.matchMedia?.(wideQuery);
  media?.addEventListener('change', listener);
  return () => media?.removeEventListener('change', listener);
};
/** Whether the screen is wide enough for the large dot-matrix pitch (a pixel screen does not shrink). */
const useWide = () => useSyncExternalStore(subscribeWide, () => window.matchMedia?.(wideQuery).matches ?? true);

/** Four macro knobs; the screen shows the one you last turned. */
function Perform() {
  const [values, setValues] = useState(macros.map((m) => m.start));
  const [last, setLast] = useState(0);
  const wide = useWide();
  const macro = macros[last] ?? { name: 'Cutoff', short: 'Cut', start: 64 };
  return (
    <Mode
      title="Perform"
      aside={
        <div className="lp-perform">
          <DotMatrix text={`${macro.short} ${String(values[last]).padStart(3, ' ')}`} size={wide ? 'large' : 'medium'} columns={42} rows={11} decorative className="lp-perform-screen" />
          <p className="lp-sr-only" aria-live="polite">
            {macro.name} {values[last]}
          </p>
          <div className="lp-perform-knobs">
            {macros.map((m, i) => (
              <Knob.Root
                key={m.name}
                value={values[i] ?? 0}
                onValueChange={(v) => {
                  setLast(i);
                  setValues((current) => current.map((c, j) => (j === i ? v : c)));
                }}
              >
                <Knob.Dial />
                <Knob.Label>{m.name}</Knob.Label>
                <Knob.Value />
              </Knob.Root>
            ))}
          </div>
        </div>
      }
    >
      <p className="lp-muted">Four macro knobs sit over every sound. Each one moves several settings at once, so one gesture takes a pad from a soft hum to a growl without opening a single menu.</p>
      <ul className="lp-ticks">
        <li>
          {icons.check}Record knob moves into the pattern
        </li>
        <li>
          {icons.check}Map any macro to a MIDI controller
        </li>
      </ul>
    </Mode>
  );
}

const channels = [
  { name: 'Drums', level: 78, fader: 72, tone: undefined },
  { name: 'Bass', level: 64, fader: 60, tone: 'teal' },
  { name: 'Chords', level: 42, fader: 48, tone: undefined },
] as const;

/** Three channel strips: gain, pan, mute and solo, a fader and a meter each. */
function Mix() {
  return (
    <Mode
      title="Mix"
      aside={
        <div className="lp-mix">
          {channels.map((ch) => (
            <ChannelStrip.Root key={ch.name} {...(ch.tone && { tone: ch.tone })} className="lp-mix-strip">
              <ChannelStrip.Knobs>
                <Knob.Root size="sm" defaultValue={50}>
                  <Knob.Dial />
                  <Knob.Label>Pan</Knob.Label>
                </Knob.Root>
              </ChannelStrip.Knobs>
              <ChannelStrip.Keys>
                <div className="lp-mix-keys">
                  <Keycap aria-label={`Mute ${ch.name}`}>M</Keycap>
                  <Keycap aria-label={`Solo ${ch.name}`}>S</Keycap>
                </div>
              </ChannelStrip.Keys>
              <ChannelStrip.Level>
                <Fader.Root size="sm" defaultValue={ch.fader}>
                  <Fader.Control>
                    <Fader.Scale />
                    <Fader.Track>
                      <Fader.Indicator />
                      <Fader.Thumb />
                    </Fader.Track>
                  </Fader.Control>
                  <Fader.Label>Level</Fader.Label>
                </Fader.Root>
                <LevelMeter value={ch.level} segments={14} warning={70} danger={90} aria-label={`${ch.name} output`} />
              </ChannelStrip.Level>
              <ChannelStrip.Name>{ch.name}</ChannelStrip.Name>
            </ChannelStrip.Root>
          ))}
        </div>
      }
    >
      <p className="lp-muted">Every track lands on a channel strip with its own fader, meter, mute and solo. Two effect buses and a master compressor finish the mix before it leaves the app.</p>
      <ul className="lp-ticks">
        <li>
          {icons.check}Export stems or a stereo mix
        </li>
        <li>
          {icons.check}Sidechain any track to the kick
        </li>
      </ul>
    </Mode>
  );
}

export function TryIt() {
  return (
    <Tabs.Root defaultValue="sequence" className="lp-tabs">
      <Tabs.List aria-label="Ways to play">
        <Tabs.Tab value="sequence">Sequence</Tabs.Tab>
        <Tabs.Tab value="perform">Perform</Tabs.Tab>
        <Tabs.Tab value="mix">Mix</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="sequence">
        <Sequence />
      </Tabs.Panel>
      <Tabs.Panel value="perform">
        <Perform />
      </Tabs.Panel>
      <Tabs.Panel value="mix">
        <Mix />
      </Tabs.Panel>
    </Tabs.Root>
  );
}
