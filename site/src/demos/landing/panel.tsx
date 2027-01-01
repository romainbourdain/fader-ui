import { Card, DotMatrix, Fader, Keycap, Knob, Led, LedChase, LevelMeter, Pad, Rack, TubeDigits, type PadTone } from 'fader-ui';
import { useEffect, useRef, useState } from 'react';

const pads: { name: string; tone: PadTone; hit: number }[] = [
  { name: 'Kick', tone: 'on', hit: 96 },
  { name: 'Snare', tone: 'on', hit: 88 },
  { name: 'Hat', tone: 'on', hit: 62 },
  { name: 'Clap', tone: 'orange', hit: 80 },
  { name: 'Tom', tone: 'on', hit: 74 },
  { name: 'Rim', tone: 'orange', hit: 58 },
  { name: 'Chord', tone: 'lilac', hit: 70 },
  { name: 'Bass', tone: 'lilac', hit: 92 },
];

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * The output meter: a strike sets it to the pad's level (scaled by the master fader), then it falls back
 * to silence within about a second. Under reduced motion it drops back in one step instead of falling.
 */
function useStrikeMeter() {
  const [level, setLevel] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const hold = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const stop = () => {
    clearInterval(timer.current);
    clearTimeout(hold.current);
  };
  useEffect(() => stop, []);
  const strike = (value: number) => {
    stop();
    setLevel(value);
    if (reducedMotion()) {
      hold.current = setTimeout(() => setLevel(0), 500);
      return;
    }
    timer.current = setInterval(() => {
      setLevel((current) => {
        const next = Math.max(0, current - 7);
        if (next === 0) clearInterval(timer.current);
        return next;
      });
    }, 60);
  };
  return [level, strike] as const;
}

/** The hero's instrument: a small rack of Mossbeat modules that respond like the app does. */
export function HeroPanel() {
  const [tempo, setTempo] = useState(112);
  const [playing, setPlaying] = useState(false);
  const [armed, setArmed] = useState(false);
  const [screen, setScreen] = useState('Pattern A1');
  const [master, setMaster] = useState(80);
  const [level, strike] = useStrikeMeter();

  // Rec arms the take; it records only while the pattern plays.
  const status = armed && playing ? 'Recording' : armed ? 'Armed' : playing ? 'Playing' : 'Stopped';

  return (
    <Rack.Root className="lp-panel">
      <Rack.Row>
        <Card.Root variant="module" tone="ink" className="lp-panel-wide">
          <Card.Header>
            <Card.Title>Pattern</Card.Title>
            <Card.Aside>
              <Led lit={playing || armed} tone={armed ? 'danger' : 'success'} label={`Transport: ${status.toLowerCase()}`} />
            </Card.Aside>
          </Card.Header>
          <Card.Body className="lp-panel-display">
            <DotMatrix text={screen} className="lp-panel-screen" />
            <div className="lp-panel-tempo">
              <TubeDigits value={String(tempo).padStart(3, '0')} valueText={`${tempo} beats per minute`} label="Tempo" className="lp-panel-tubes" />
              <span className="lp-caption">BPM</span>
            </div>
          </Card.Body>
          <Card.Footer>
            <LedChase count={8} lit={playing} continuous />
            <span>{status}</span>
          </Card.Footer>
        </Card.Root>
        <Card.Root variant="module" className="lp-panel-transport-card">
          <Card.Header>
            <Card.Title>Transport</Card.Title>
          </Card.Header>
          <Card.Body className="lp-panel-transport">
            <div className="lp-panel-keys">
              <Keycap tone="teal" pressed={playing} onPressedChange={setPlaying}>
                Play
              </Keycap>
              <Keycap tone="orange" pressed={armed} onPressedChange={setArmed}>
                Rec
              </Keycap>
            </div>
            <Knob.Root size="sm" min={60} max={180} value={tempo} onValueChange={setTempo} formatValue={(v) => `${v} BPM`}>
              <Knob.Dial />
              <Knob.Label>Tempo</Knob.Label>
            </Knob.Root>
          </Card.Body>
        </Card.Root>
      </Rack.Row>
      <Rack.Row>
        <Card.Root variant="module" className="lp-panel-wide lp-panel-pads-card">
          <Card.Header>
            <Card.Title>Pads</Card.Title>
            <Card.Description>Strike one to light it.</Card.Description>
          </Card.Header>
          <Card.Body className="lp-panel-pads-body">
            <div className="lp-panel-pads">
              {pads.map((pad) => (
                <Pad
                  key={pad.name}
                  tone={pad.tone}
                  onClick={() => {
                    setScreen(pad.name);
                    strike(Math.round((pad.hit * master) / 100));
                  }}
                >
                  {pad.name}
                </Pad>
              ))}
            </div>
          </Card.Body>
        </Card.Root>
        <Card.Root variant="module" tone="teal">
          <Card.Header>
            <Card.Title>Output</Card.Title>
          </Card.Header>
          <Card.Body className="lp-panel-output">
            <Fader.Root size="sm" value={master} onValueChange={setMaster} formatValue={(v) => `${v} %`}>
              <Fader.Control>
                <Fader.Scale />
                <Fader.Track>
                  <Fader.Indicator />
                  <Fader.Thumb />
                </Fader.Track>
              </Fader.Control>
              <Fader.Label>Master</Fader.Label>
            </Fader.Root>
            <LevelMeter value={level} segments={14} warning={70} danger={90} label="Out" />
          </Card.Body>
        </Card.Root>
      </Rack.Row>
    </Rack.Root>
  );
}
