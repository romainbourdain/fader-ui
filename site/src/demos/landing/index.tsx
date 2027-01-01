import {
  Accordion,
  Avatar,
  Badge,
  Button,
  Card,
  EmbossedLabel,
  Field,
  Gauge,
  Input,
  Led,
  LevelMeter,
  NavigationMenu,
  Separator,
  Table,
  Toast,
  Toggle,
  ToggleGroup,
  TubeDigits,
} from 'fader-ui';
import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { hrefFor, scrollToAnchor } from '../../lib/router.tsx';
import type { DemoMeta } from '../registry.ts';
import { icons, Mark } from './icons.tsx';
import { HeroPanel } from './panel.tsx';
import { TryIt } from './try-it.tsx';
import './landing.css';

export const meta: DemoMeta = {
  title: 'Landing',
  description: 'The marketing page of Mossbeat, a made-up desktop groovebox: a playable hero panel, features, modes, pricing and FAQ.',
  order: 2,
};

const page = '/demo/landing';
const to = (section: string) => hrefFor(page, section);
/**
 * A link to a section of this page. Following the link of the section already in the URL fires no
 * hashchange, so the router would not scroll: the click scrolls by hand then.
 */
const jump = (section?: string) => {
  const href = section ? to(section) : hrefFor(page);
  return {
    href,
    onClick: () => {
      if (window.location.hash === href) scrollToAnchor(section);
    },
  };
};

function Section({ id, eyebrow, title, lead, children, className }: { id: string; eyebrow: string; title: string; lead?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`lp-section${className ? ` ${className}` : ''}`}>
      <div className="lp-section-head">
        <p className="lp-eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`} className="lp-h2">
          {title}
        </h2>
        {lead ? <p className="lp-lead">{lead}</p> : null}
      </div>
      {children}
    </section>
  );
}

function SiteHeader() {
  return (
    <header className="lp-header">
      <div className="lp-header-inner">
        <a className="lp-brand" {...jump()}>
          <Mark />
          <span>Mossbeat</span>
        </a>
        <NavigationMenu.Root aria-label="Main" className="lp-nav">
          <NavigationMenu.List>
            <NavigationMenu.Item>
              <NavigationMenu.Trigger>Product</NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <NavigationMenu.Link {...jump('features')} description="What sits on the panel, and why.">
                  Features
                </NavigationMenu.Link>
                <NavigationMenu.Link {...jump('try')} description="Sequence, perform and mix, right on this page.">
                  Try it
                </NavigationMenu.Link>
                <NavigationMenu.Link {...jump('specs')} description="Formats, limits and system needs.">
                  Specifications
                </NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Link {...jump('pricing')}>Pricing</NavigationMenu.Link>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Link {...jump('faq')}>Questions</NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>
          <NavigationMenu.Popup />
        </NavigationMenu.Root>
        <Button size="sm" variant="primary" render={<a {...jump('pricing')} />} nativeButton={false} className="lp-header-cta lp-link-button">
          Get Mossbeat
        </Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="lp-hero" aria-labelledby="hero-title">
      <div className="lp-hero-copy">
        <Badge tone="lilac" className="lp-hero-badge">
          <Led lit tone="on" />
          Version 2 · made up for this demo
        </Badge>
        <h1 id="hero-title" className="lp-h1">
          A whole studio on one warm panel.
        </h1>
        <p className="lp-hero-sub">Mossbeat is a desktop groovebox. Drums, bass and chords on eight tracks, played from pads and keys, mixed on faders that feel like the real thing.</p>
        <div className="lp-hero-ctas">
          <Button size="lg" variant="primary" render={<a {...jump('pricing')} />} nativeButton={false} className="lp-link-button">
            Get started free
          </Button>
          <Button size="lg" variant="secondary" render={<a {...jump('try')} />} nativeButton={false} className="lp-link-button">
            {icons.play}
            Try it in the page
          </Button>
        </div>
        <p className="lp-caption lp-hero-note">macOS, Windows and Linux. The free plan never expires.</p>
      </div>
      <div className="lp-hero-stage">
        <h2 className="lp-sr-only">The Mossbeat panel</h2>
        <HeroPanel />
        <p className="lp-caption lp-hero-hint">
          This panel is live: strike a pad, turn the tempo knob, press <strong>Play</strong>.
        </p>
      </div>
    </section>
  );
}

const features = [
  { icon: icons.steps, tag: 'Sequencer', tone: undefined, label: 'teal', title: 'Patterns that breathe', body: 'Each track runs at its own length and speed. Odd loops drift against each other and keep a beat moving for hours.', wide: true },
  { icon: icons.wave, tag: 'Engine', tone: 'teal', label: undefined, title: 'Sounds you can bend', body: 'Sixty-four voices of sample and synth, each with a filter, drive and an envelope you can grab.' },
  { icon: icons.keys, tag: 'Keys', tone: undefined, label: 'lilac', title: 'Play from the keyboard', body: 'Your computer keys become pads. No controller needed to start.' },
  { icon: icons.sliders, tag: 'Mixer', tone: undefined, label: 'orange', title: 'Faders, not menus', body: 'Every track gets a channel strip. Grab a fader, watch the meter move.' },
  { icon: icons.plug, tag: 'Connect', tone: 'coral', label: undefined, title: 'Plays well with others', body: 'MIDI in and out, clock sync, and a plug-in version for your editor.' },
  { icon: icons.leaf, tag: 'Light', tone: undefined, label: 'coral', title: 'Small and quick', body: 'A small download that opens in under a second and runs cool on a laptop.', wide: true },
] as const;

/** Three tracks of 3, 4 and 5 steps, drawn as rows of lights: where their hits line up drifts along the bar. */
function Polyrhythm() {
  return (
    <div className="lp-poly" aria-hidden="true">
      {[3, 4, 5].map((length) => (
        <div key={length} className="lp-poly-row">
          {Array.from({ length: 15 }, (_, i) => (
            <Led key={i} shape="pill" lit={i % length === 0} />
          ))}
        </div>
      ))}
    </div>
  );
}

function Features() {
  return (
    <Section id="features" eyebrow="Features" title="Built like an instrument" lead="Every control has one job, a place on the panel and a light that tells you what it is doing.">
      <ul className="lp-features">
        {features.map((f) => (
          <li key={f.title} className={'wide' in f && f.wide ? 'lp-feature-wide' : undefined}>
            <Card.Root variant="module" {...(f.tone && { tone: f.tone })} className="lp-feature">
              <Card.Header>
                <div className="lp-feature-top">
                  <span className="lp-feature-icon">{f.icon}</span>
                  <EmbossedLabel {...(f.label && { tone: f.label })}>{f.tag}</EmbossedLabel>
                </div>
                <Card.Title>{f.title}</Card.Title>
              </Card.Header>
              <Card.Body className="lp-feature-content">
                <p className="lp-feature-body">{f.body}</p>
                {f.tag === 'Sequencer' ? <Polyrhythm /> : null}
                {f.tag === 'Light' ? (
                  <div className="lp-feature-readout">
                    <TubeDigits value="0.8" valueText="0.8 seconds" label="Time to open" className="lp-feature-tubes" />
                    <span className="lp-caption">seconds to open, our target</span>
                  </div>
                ) : null}
              </Card.Body>
            </Card.Root>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const specs = [
  ['Tracks', '8, each with its own length (1 to 64 steps)'],
  ['Voices', '64, shared between tracks'],
  ['Sound sources', 'Sampler, two-oscillator synth, noise'],
  ['Effects', 'Two buses: delay and reverb, plus a master compressor'],
  ['Export', 'WAV and FLAC, stereo mix or stems, up to 96 kHz'],
  ['MIDI', 'In, out and clock; any knob can be mapped'],
  ['Systems', 'macOS 13+, Windows 10+, Linux (x64 and ARM)'],
] as const;

function Specs() {
  return (
    <Section id="specs" eyebrow="Specifications" title="The numbers" lead="Everything the app does, in one table.">
      <div className="lp-specs">
        <div className="lp-specs-table">
          <Table.Root>
            <Table.Caption>Mossbeat 2 at a glance</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.Head>Part</Table.Head>
                <Table.Head>Detail</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {specs.map(([part, detail]) => (
                <Table.Row key={part}>
                  <Table.Head scope="row">{part}</Table.Head>
                  <Table.Cell>{detail}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </div>
        <Card.Root variant="module" tone="ink" className="lp-specs-gauges">
          <Card.Header>
            <Card.Title>Load, eight tracks playing</Card.Title>
            <Card.Description>Design targets for this made-up app.</Card.Description>
          </Card.Header>
          <Card.Body className="lp-gauges">
            <Gauge size="sm" value={14} warning={70} danger={90} unit="%" label="CPU" showValue />
            <Gauge size="sm" value={4} min={0} max={20} divisions={4} warning={12} danger={16} unit="ms" label="Latency" showValue />
            <Gauge size="sm" value={180} min={0} max={1000} divisions={5} warning={700} danger={850} unit="MB" label="Memory" showValue />
          </Card.Body>
          <Card.Footer className="lp-specs-voices">
            <LevelMeter orientation="horizontal" segments={16} value={48} max={64} warning={52} danger={60} label="Voices in use" showValue formatValue={(v) => `${v} of 64`} />
          </Card.Footer>
        </Card.Root>
      </div>
    </Section>
  );
}

const quotes = [
  { name: 'Juniper Quayle', role: 'Plays in a two-person synth band', initials: 'JQ', tone: 'teal', text: 'I opened it on the train and had a bassline before my stop. The pads feel like they push back.' },
  { name: 'Otto Fernwhistle', role: 'Teaches music after school', initials: 'OF', tone: 'coral', text: 'My students understand a mixer the moment they see the faders. Nobody asks where the menu is.' },
  { name: 'Pia Moss', role: 'Makes sounds for small games', initials: 'PM', tone: 'lilac', text: 'Odd-length tracks are the whole trick. Eight bars of loop turn into a minute of variety.' },
] as const;

function Voices() {
  return (
    <Section id="voices" eyebrow="Voices" title="From people who play it" lead="Made-up people, for this demo page.">
      <ul className="lp-quotes">
        {quotes.map((q) => (
          <li key={q.name}>
            <Card.Root className="lp-quote">
              <Card.Body className="lp-quote-body">
                <blockquote className="lp-quote-text">
                  <p>{q.text}</p>
                </blockquote>
              </Card.Body>
              <Card.Footer className="lp-quote-foot">
                <p className="lp-quote-who">
                  <Avatar.Root tone={q.tone}>
                    <Avatar.Fallback>{q.initials}</Avatar.Fallback>
                  </Avatar.Root>
                  <span>
                    <strong>{q.name}</strong>
                    <span className="lp-caption">{q.role}</span>
                  </span>
                </p>
              </Card.Footer>
            </Card.Root>
          </li>
        ))}
      </ul>
    </Section>
  );
}

type Billing = 'monthly' | 'yearly';
const plans = [
  {
    name: 'Pocket',
    blurb: 'Everything you need to start.',
    price: { monthly: 0, yearly: 0 },
    cta: 'Download free',
    features: [
      ['4 tracks, 32 steps', true],
      ['40 built-in sounds', true],
      ['Stereo WAV export', true],
      ['Stems and FLAC export', false],
      ['MIDI out and clock sync', false],
      ['Plug-in version', false],
    ],
  },
  {
    name: 'Studio',
    blurb: 'For finished tracks.',
    price: { monthly: 9, yearly: 84 },
    cta: 'Start a 14-day trial',
    popular: true,
    features: [
      ['8 tracks, 64 steps', true],
      ['600 sounds and your own samples', true],
      ['Stereo WAV export', true],
      ['Stems and FLAC export', true],
      ['MIDI out and clock sync', true],
      ['Plug-in version', true],
    ],
  },
  {
    name: 'Workshop',
    blurb: 'Studio for a whole classroom.',
    price: { monthly: 29, yearly: 276 },
    cta: 'Talk to us',
    features: [
      ['Everything in Studio', true],
      ['25 seats, one invoice', true],
      ['Shared sound library', true],
      ['Lesson projects to start from', true],
      ['Offline licences', true],
      ['Priority help', true],
    ],
  },
] as const;

function Pricing() {
  const [billing, setBilling] = useState<Billing>('yearly');
  const { add } = Toast.useManager();
  return (
    <Section id="pricing" eyebrow="Pricing" title="Pick a panel" lead="Start free and keep it as long as you like. Upgrade when your tracks need more room.">
      <div className="lp-billing">
        <ToggleGroup aria-label="Billing period" value={[billing]} onValueChange={(next) => next[0] && setBilling(next[0] as Billing)}>
          <Toggle value="monthly">Monthly</Toggle>
          <Toggle value="yearly">Yearly</Toggle>
        </ToggleGroup>
        <span className="lp-caption">Yearly saves about two months.</span>
      </div>
      <ul className="lp-plans">
        {plans.map((plan) => {
          const amount = plan.price[billing];
          const popular = 'popular' in plan && plan.popular;
          return (
            <li key={plan.name}>
              <Card.Root render={<article />} {...(popular ? { variant: 'module' as const } : {})} className={`lp-plan${popular ? ' lp-plan-popular' : ''}`}>
                <Card.Header>
                  <Card.Title>{plan.name}</Card.Title>
                  <Card.Description>{plan.blurb}</Card.Description>
                  {popular ? (
                    <Card.Aside>
                      <Badge tone="orange">Most popular</Badge>
                    </Card.Aside>
                  ) : null}
                </Card.Header>
                <Card.Body className="lp-plan-body">
                  <p className="lp-price">
                    <span className="lp-price-amount">{amount === 0 ? 'Free' : `$${amount}`}</span>
                    {amount === 0 ? <span className="lp-caption">forever</span> : <span className="lp-caption">{billing === 'monthly' ? 'per month' : 'per year'}</span>}
                  </p>
                  <ul className="lp-plan-features">
                    {plan.features.map(([label, included]) => (
                      <li key={label} data-included={included || undefined}>
                        {included ? icons.check : icons.dash}
                        <span>
                          {included ? null : <span className="lp-sr-only">Not included: </span>}
                          {label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card.Body>
                <Card.Footer>
                  <Button
                    variant={popular ? 'primary' : 'secondary'}
                    className="lp-plan-cta"
                    onClick={() => add({ title: 'This is a demo page', description: `Mossbeat is made up, so the ${plan.name} plan cannot be bought or downloaded.` })}
                  >
                    {plan.cta}
                  </Button>
                </Card.Footer>
              </Card.Root>
            </li>
          );
        })}
      </ul>
      <p className="lp-caption lp-center">Demo prices in a made-up shop: nothing on this page is for sale.</p>
    </Section>
  );
}

const faqs = [
  { q: 'Do I need a controller or an audio interface?', a: 'No. Mossbeat plays through your computer’s speakers or headphones, and your keyboard works as a set of pads. Plug in a MIDI controller whenever you want real keys and knobs.' },
  { q: 'Can I use my own samples?', a: 'Yes, on Studio and Workshop. Drag a WAV, AIFF or FLAC file onto a pad and it is trimmed, named and ready to sequence.' },
  { q: 'What happens to my projects if I stop paying?', a: 'They stay yours and keep opening. Tracks beyond the free plan’s four become read-only until you upgrade again; nothing is deleted.' },
  { q: 'Does it work offline?', a: 'Completely. The app never needs a connection to make sound; it checks your licence once a month when it can.' },
  { q: 'Is there a version for tablets?', a: 'Not yet. The panel is designed for a pointer and a keyboard first; a touch layout is on the list.' },
] as const;

function Faq() {
  return (
    <Section id="faq" eyebrow="Questions" title="Asked often" lead="Short answers to what people ask before they download." className="lp-faq">
      <Card.Root className="lp-faq-card">
        <Card.Body>
          <Accordion.Root defaultValue={['q0']}>
            {faqs.map((item, i) => (
              <Accordion.Item key={item.q} value={`q${i}`}>
                <Accordion.Header>
                  <Accordion.Trigger>{item.q}</Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel>
                  <p className="lp-faq-answer">{item.a}</p>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </Card.Body>
      </Card.Root>
    </Section>
  );
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Newsletter() {
  const { add } = Toast.useManager();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [attempt, setAttempt] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  // An invalid address puts focus back in the field and says the error in a live region: the field's
  // own error is not announced when it appears, and Enter in the field leaves focus where it was.
  const fail = (message: string) => {
    setError(message);
    setAttempt((n) => n + 1);
    input.current?.focus();
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!value) return fail('Enter your email address.');
    if (!emailPattern.test(value)) return fail('Enter an email address like name@example.com.');
    setError(undefined);
    setEmail('');
    add({ type: 'success', title: 'You are on the list', description: `This is a demo: nothing was sent to ${value}.` });
  };

  return (
    <section id="newsletter" aria-labelledby="newsletter-title" className="lp-section">
      <Card.Root className="lp-newsletter">
        <div className="lp-newsletter-copy">
          <p className="lp-eyebrow">Newsletter</p>
          <h2 id="newsletter-title" className="lp-h2">
            One letter a month
          </h2>
          <p className="lp-muted">New sounds, a pattern to steal and what we are building next. No tracking, and one click to leave.</p>
        </div>
        <form className="lp-newsletter-form" noValidate onSubmit={submit}>
          <Field.Root invalid={error !== undefined} className="lp-newsletter-field">
            <Field.Label>Email address</Field.Label>
            <Input
              ref={input}
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError(undefined);
              }}
            />
            {error ? <Field.Error match>{error}</Field.Error> : null}
          </Field.Root>
          <Button type="submit" variant="primary" className="lp-newsletter-submit">
            Subscribe
          </Button>
          <p className="lp-sr-only" role="status">
            {/* A new node per attempt, so the same message is announced again on a second try. */}
            {error ? <span key={attempt}>{error}</span> : null}
          </p>
        </form>
      </Card.Root>
    </section>
  );
}

function Toasts() {
  const { toasts } = Toast.useManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Title />
      <Toast.Description />
      <Toast.Close />
    </Toast.Root>
  ));
}

const footerColumns = [
  { title: 'Product', links: [['Features', 'features'], ['Try it', 'try'], ['Specifications', 'specs'], ['Voices', 'voices']] },
  { title: 'Get started', links: [['Pricing', 'pricing'], ['Questions', 'faq'], ['Newsletter', 'newsletter']] },
] as const;

function SiteFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-footer-top">
        <div className="lp-footer-brand">
          <a className="lp-brand" {...jump()}>
            <Mark />
            <span>Mossbeat</span>
          </a>
          <p className="lp-muted">A groovebox for the desk you already have.</p>
        </div>
        <nav aria-label="Footer" className="lp-footer-nav">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h2 className="lp-footer-title">{col.title}</h2>
              <ul>
                {col.links.map(([label, id]) => (
                  <li key={id}>
                    <a {...jump(id)}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <Separator />
      <div className="lp-footer-bottom">
        <p>Demo page. Mossbeat, its workshop, prices and people are made up to show the design system; nothing here is a real product.</p>
        <p>Built with fader-ui.</p>
      </div>
    </footer>
  );
}

export default function LandingDemo() {
  return (
    <Toast.Provider>
      <div className="lp-root">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="lp-main">
          <Hero />
          <Features />
          <Section id="try" eyebrow="Try it" title="Three ways to play" lead="Switch modes and play: each panel behaves as it does in the app, minus the sound.">
            <Card.Root className="lp-try-card">
              <Card.Body>
                <TryIt />
              </Card.Body>
            </Card.Root>
          </Section>
          <Specs />
          <Voices />
          <Pricing />
          <Faq />
          <Newsletter />
        </main>
        <SiteFooter />
      </div>
      <Toast.Portal>
        <Toast.Viewport>
          <Toasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
