import { Card, Kbd, Keycap, Knob, Led, LevelMeter, Pad, RotarySelector } from 'fader-ui';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

const notes = [
  { key: '1', legend: 'C', frequency: 261.63, tone: 'on' },
  { key: '2', legend: 'E', frequency: 329.63, tone: 'orange' },
  { key: '3', legend: 'G', frequency: 392.0, tone: 'lilac' },
  { key: '4', legend: 'A', frequency: 440.0, tone: 'on' },
] as const;

const waves = [
  { value: 'sine', legend: 'Sine' },
  { value: 'triangle', legend: 'Tri' },
  { value: 'square', legend: 'Square' },
  { value: 'sawtooth', legend: 'Saw' },
] as const satisfies readonly { value: OscillatorType; legend: string }[];

interface Engine {
  context: AudioContext;
  master: GainNode;
  echo: GainNode;
}

/** The Web Audio graph, made on the first strike (browsers only allow sound after a user gesture). */
function createEngine(): Engine | null {
  const Context = window.AudioContext as typeof AudioContext | undefined;
  if (!Context) return null;
  const context = new Context();
  const master = context.createGain();
  master.connect(context.destination);
  // A short tape-like echo: a delay that feeds back into itself, sent to the master when switched on.
  const echo = context.createGain();
  echo.gain.value = 0;
  const delay = context.createDelay(1);
  delay.delayTime.value = 0.28;
  const feedback = context.createGain();
  feedback.gain.value = 0.38;
  echo.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(master);
  return { context, master, echo };
}

/**
 * A small instrument made of fader-ui parts: four pads play a note each through Web Audio, and the
 * selector, knobs and key shape the sound. Nothing plays until a pad is struck.
 */
export function Sketchpad() {
  const engine = useRef<Engine | null>(null);
  const pads = useRef<(HTMLButtonElement | null)[]>([]);
  const [wave, setWave] = useState<OscillatorType>('triangle');
  const [decay, setDecay] = useState(0.8);
  const [volume, setVolume] = useState(60);
  const [echo, setEcho] = useState(false);
  const [level, setLevel] = useState(0);
  const [supported, setSupported] = useState(true);
  const frame = useRef(0);

  useEffect(() => {
    if (engine.current) engine.current.master.gain.value = (volume / 100) * 0.5;
  }, [volume]);
  useEffect(() => {
    if (engine.current) engine.current.echo.gain.value = echo ? 0.6 : 0;
  }, [echo]);
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      void engine.current?.context.close();
    },
    [],
  );

  function strike(frequency: number) {
    engine.current ??= createEngine();
    const audio = engine.current;
    if (!audio) {
      setSupported(false);
      return;
    }
    audio.master.gain.value = (volume / 100) * 0.5;
    audio.echo.gain.value = echo ? 0.6 : 0;
    const { context } = audio;
    void context.resume();
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    oscillator.type = wave;
    oscillator.frequency.value = frequency;
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(0.9, now + 0.01);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    oscillator.connect(envelope);
    envelope.connect(audio.master);
    envelope.connect(audio.echo);
    oscillator.start(now);
    oscillator.stop(now + decay + 0.05);

    // The output meter follows the note's envelope, from the volume down to silence.
    cancelAnimationFrame(frame.current);
    if (volume === 0) return;
    let start: number | undefined;
    const peak = volume;
    const step = (time: number) => {
      start ??= time;
      const t = (time - start) / 1000;
      const next = t >= decay ? 0 : peak * (1 - t / decay) ** 2;
      setLevel(next);
      if (next > 0) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  // Keys 1 to 4 play the pads while focus is inside the module, so the shortcuts never fire elsewhere.
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    // A held key plays once, not at the keyboard's repeat rate.
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    const index = notes.findIndex((note) => note.key === event.key);
    if (index < 0) return;
    event.preventDefault();
    pads.current[index]?.click();
  }

  return (
    <Card.Root variant="module" tone="ink" className="pf-sketchpad" render={<section />} onKeyDown={onKeyDown}>
      <Card.Header>
        <Card.Title>Sketchpad</Card.Title>
        <Card.Description>Strike a pad to hear it. Sound plays through your speakers.</Card.Description>
        <Card.Aside>
          <Led lit={level > 0} tone="success" label={level > 0 ? 'Output: playing' : 'Output: silent'} />
        </Card.Aside>
      </Card.Header>
      <Card.Body className="pf-sketchpad-body">
        <div className="pf-pads" role="group" aria-label="Notes">
          {notes.map((note, index) => (
            <Pad
              key={note.key}
              tone={note.tone}
              ref={(element: HTMLButtonElement | null) => {
                pads.current[index] = element;
              }}
              onClick={() => strike(note.frequency)}
            >
              {note.legend}
            </Pad>
          ))}
        </div>
        <div className="pf-sketchpad-controls">
          <RotarySelector label="Wave" positions={waves} value={wave} onValueChange={setWave} />
          <Knob.Root size="sm" min={0.2} max={2} step={0.1} value={decay} onValueChange={setDecay} formatValue={(value) => `${value.toFixed(1)} s`}>
            <Knob.Dial />
            <Knob.Label>Decay</Knob.Label>
            <Knob.Value />
          </Knob.Root>
          <Knob.Root size="sm" value={volume} onValueChange={setVolume} formatValue={(value) => `${Math.round(value)}%`}>
            <Knob.Dial />
            <Knob.Label>Volume</Knob.Label>
            <Knob.Value />
          </Knob.Root>
          <LevelMeter value={level} segments={10} warning={70} danger={90} label="Output" />
        </div>
        <div className="pf-sketchpad-keys">
          <Keycap tone="coral" pressed={echo} onPressedChange={setEcho}>
            Echo
          </Keycap>
        </div>
      </Card.Body>
      <Card.Footer>
        {supported && (
          <span>
            Keys <Kbd>1</Kbd> to <Kbd>4</Kbd> play the pads while the sketchpad has focus.
          </span>
        )}
        {/* Always in the page, so the message is announced when it fills in. */}
        <span role="status">{supported ? null : 'This browser cannot play sound, so the pads stay silent.'}</span>
      </Card.Footer>
    </Card.Root>
  );
}
