import {
  Accordion,
  Avatar,
  Badge,
  Button,
  Card,
  ChannelStrip,
  Dialog,
  DotMatrix,
  Drawer,
  EmbossedLabel,
  Field,
  FlipClock,
  Gauge,
  Input,
  Label,
  Led,
  LevelMeter,
  LeverSwitch,
  Photo,
  Rack,
  Radio,
  RadioGroup,
  RotarySelector,
  Separator,
  Table,
  Textarea,
  Toast,
  Toggle,
  ToggleGroup,
  Tooltip,
  TubeDigits,
} from 'fader-ui';
import { useEffect, useRef, useState, useSyncExternalStore, type ComponentProps, type FormEvent, type MouseEvent } from 'react';
import { hrefFor, scrollToAnchor, useRoute } from '../../lib/router.tsx';
import { useTheme } from '../../lib/theme.ts';
import type { DemoMeta } from '../registry.ts';
import { disciplines, process, projects, roles, skills, talks, type Discipline, type Project } from './data.ts';
import { portrait } from './images.ts';
import { Sketchpad } from './Sketchpad.tsx';
import './portfolio.css';

export const meta: DemoMeta = {
  title: 'Portfolio',
  description: 'A one-page portfolio for a fictional interface and sound designer: work, studio, experience and a contact form.',
  order: 1,
};

const PATH = '/demo/portfolio';
const NAME = 'Juno Halvorsen';
const EMAIL = 'juno@example.com';

const sections = [
  { id: 'work', label: 'Work' },
  { id: 'studio', label: 'Studio' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

const toneOf = Object.fromEntries(disciplines.map((d) => [d.value, d.tone])) as Record<Discipline, 'teal' | 'coral' | 'orange'>;
const labelOf = Object.fromEntries(disciplines.map((d) => [d.value, d.label])) as Record<Discipline, string>;

/** Whether a media query matches, kept in sync with the window. */
function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (listener) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    },
    () => window.matchMedia(query).matches,
  );
}

/** The section in view, for `aria-current` in the page's navigation; none while the hero is in view. */
function useSectionInView(): string | undefined {
  const [current, setCurrent] = useState<string>();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
        // Back above the first section: no section is current any more.
        else if ((document.getElementById(sections[0].id)?.getBoundingClientRect().top ?? 0) > window.innerHeight * 0.3) setCurrent(undefined);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
  return current;
}

/**
 * Moves keyboard focus to a section (or to the main content for the top of the page) once a link has
 * scrolled there, so the next Tab continues from it. The hash router's `#/demo/portfolio#work` matches no
 * element id, so the browser does not move focus itself.
 */
function focusSection(id: string | undefined) {
  requestAnimationFrame(() => document.getElementById(id ?? 'main')?.focus({ preventScroll: true }));
}

/** A link to a section of this page (or its top): the hash router reads `#/demo/portfolio#work` as page + section. */
function SectionLink({ id, children, onClick, ...props }: Omit<ComponentProps<'a'>, 'href'> & { id?: string | undefined }) {
  const route = useRoute();
  return (
    <a
      {...props}
      href={hrefFor(PATH, id)}
      onClick={(event) => {
        onClick?.(event);
        // The section already in the URL fires no hashchange, so scroll by hand.
        if (route.anchor === id) scrollToAnchor(id);
        focusSection(id);
      }}
    >
      {children}
    </a>
  );
}

function PageHeader() {
  const [theme, setTheme] = useTheme();
  const current = useSectionInView();
  return (
    <header className="pf-header">
      <div className="pf-header-bar">
        <SectionLink className="pf-brand">
          <Avatar.Root size="sm">
            <Avatar.Image src={portrait} alt="" />
            <Avatar.Fallback aria-hidden="true">JH</Avatar.Fallback>
          </Avatar.Root>
          {NAME}
        </SectionLink>
        <nav className="pf-nav" aria-label="Sections">
          <ul>
            {sections.map(({ id, label }) => (
              <li key={id}>
                <Button size="sm" variant="ghost" nativeButton={false} render={<SectionLink id={id} aria-current={current === id ? 'location' : undefined} />}>
                  {label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <Label className="pf-theme">
          <LeverSwitch checked={theme === 'dark'} onCheckedChange={(on) => setTheme(on ? 'dark' : 'light')} />
          Dark
        </Label>
      </div>
    </header>
  );
}

const modes = [
  { value: 'Hello', legend: 'Hello', title: 'Hello there', body: 'Turn the selector to hear what I do.' },
  { value: 'Design', legend: 'Design', title: 'Interfaces', body: 'Apps, panels and signs that explain themselves.' },
  { value: 'Sound', legend: 'Sound', title: 'Sound', body: 'Chimes, sound banks and the noise between stations.' },
  { value: 'Build', legend: 'Build', title: 'Prototypes', body: 'Working models in the real material, early.' },
] as const;

/** The hero's rack unit: a dot-matrix greeting picked with a rotary selector, and two counters. */
function HeroUnit() {
  const [mode, setMode] = useState<(typeof modes)[number]['value']>('Hello');
  const current = modes.find((m) => m.value === mode) ?? modes[0];
  return (
    <Rack.Root className="pf-unit" render={<aside />} aria-label="Studio unit">
      <Card.Root variant="module" tone="ink">
        <Card.Header>
          <Card.Title render={<p />}>JH-01</Card.Title>
          <Card.Aside>
            <Led lit tone="success" label="Power: on" />
          </Card.Aside>
        </Card.Header>
        <Card.Body className="pf-unit-display">
          <DotMatrix size="large" columns={40} rows={11} text={mode} align="center" />
          <RotarySelector label="Mode" positions={modes} value={mode} onValueChange={setMode} />
          <p className="pf-unit-readout">
            <strong>{current.title}</strong>
            {current.body}
          </p>
        </Card.Body>
      </Card.Root>
      <Rack.Row>
        <Card.Root variant="module" tone="teal">
          <Card.Header>
            <Card.Title render={<p />} id="pf-shipped">
              Projects shipped
            </Card.Title>
          </Card.Header>
          <Card.Body>
            <FlipClock value="048" valueText="48" aria-labelledby="pf-shipped" className="pf-counter" />
          </Card.Body>
        </Card.Root>
        <Card.Root variant="module">
          <Card.Header>
            <Card.Title render={<p />} id="pf-years">
              Years in practice
            </Card.Title>
          </Card.Header>
          <Card.Body>
            <TubeDigits value="12" aria-labelledby="pf-years" className="pf-counter" />
          </Card.Body>
        </Card.Root>
      </Rack.Row>
    </Rack.Root>
  );
}

function Hero() {
  return (
    <section className="pf-hero" aria-labelledby="pf-title">
      <div className="pf-hero-copy">
        <ul className="pf-roles" aria-label="Roles">
          <li>
            <EmbossedLabel tone="teal">Interface design</EmbossedLabel>
          </li>
          <li>
            <EmbossedLabel tone="coral">Sound design</EmbossedLabel>
          </li>
          <li>
            <EmbossedLabel>Hardware panels</EmbossedLabel>
          </li>
        </ul>
        <h1 id="pf-title" className="pf-title">
          {NAME}
        </h1>
        <p className="pf-lead">I design instruments, apps and public places that people touch and hear, and I tune the sounds that make them feel alive.</p>
        <p className="pf-status">
          <Led lit tone="success" activity="pulse" />
          Available for new projects from March 2027
        </p>
        <div className="pf-actions">
          <Button size="lg" variant="primary" nativeButton={false} render={<SectionLink id="work" />}>
            See selected work
          </Button>
          <Button size="lg" nativeButton={false} render={<SectionLink id="contact" />}>
            Start a project
          </Button>
        </div>
      </div>
      <HeroUnit />
    </section>
  );
}

function ProjectPhoto({ project, large = false }: { project: Project; large?: boolean }) {
  const { image } = project;
  return image.variant === 'screen' ? (
    <Photo variant="screen" bezel src={image.src} alt={image.alt} ratio={4 / 3} />
  ) : (
    <Photo src={image.src} alt={image.alt} ratio={4 / 3} {...(!large && image.tilt && { tilt: image.tilt })} tape={large ? 'corners' : 'top'} />
  );
}

function Tags({ project }: { project: Project }) {
  return (
    <ul className="pf-tags" aria-label="Disciplines">
      {project.disciplines.map((d) => (
        <li key={d}>
          <Badge tone={toneOf[d]}>{labelOf[d]}</Badge>
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (event: MouseEvent<HTMLElement>) => void }) {
  return (
    <Card.Root render={<article />} className="pf-project">
      <div className="pf-project-media">
        <ProjectPhoto project={project} />
      </div>
      <Card.Header>
        <Card.Title>
          <Card.Link render={<button type="button" />} className="pf-project-link" onClick={onOpen}>
            {project.title}
          </Card.Link>
        </Card.Title>
        <Card.Description>{project.summary}</Card.Description>
      </Card.Header>
      <Card.Footer className="pf-project-footer">
        <Tags project={project} />
        <span className="pf-muted">
          {project.client}, {project.year}
        </span>
      </Card.Footer>
    </Card.Root>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="pf-detail-body">
      <div className="pf-detail-media">
        <ProjectPhoto project={project} large />
      </div>
      <div className="pf-detail-text">
        <div className="pf-detail-meta">
          <Tags project={project} />
          <span className="pf-muted">
            {project.client}, {project.year}
          </span>
        </div>
        <h3>Role</h3>
        <p>{project.role}</p>
        <h3>What I did</h3>
        <ul className="pf-list">
          {project.did.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h3>Outcome</h3>
        <p>{project.outcome}</p>
      </div>
    </div>
  );
}

const filters = [{ value: 'all', label: 'All' }, ...disciplines] as const;

function Work({ onAsk }: { onAsk: (project: Project) => void }) {
  const [filter, setFilter] = useState<'all' | Discipline>('all');
  const [open, setOpen] = useState(false);
  const [project, setProject] = useState<Project>(projects[0] as Project);
  const ask = useRef(false);
  const narrow = useMediaQuery('(max-width: 40rem)');
  const shown = filter === 'all' ? projects : projects.filter((p) => p.disciplines.includes(filter));

  const opener = useRef<HTMLElement | null>(null);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next && ask.current) onAsk(project);
  };
  // Closing returns focus to the card that opened the details. Asking about a project moves to the form
  // instead, so focus stays where `onAsk` put it rather than jumping back up to the card.
  const finalFocus = () => {
    if (!ask.current) return opener.current;
    ask.current = false;
    return false;
  };
  const askButton = (
    <Button
      variant="primary"
      onClick={() => {
        ask.current = true;
        onOpenChange(false);
      }}
    >
      Ask about a project like this
    </Button>
  );

  return (
    <section id="work" tabIndex={-1} className="pf-section" aria-labelledby="pf-work-title">
      <div className="pf-section-head">
        <div>
          <p className="pf-kicker">01 · Selected work</p>
          <h2 id="pf-work-title">Things people play, hear and hold</h2>
          <p className="pf-section-lead">Six projects from the last four years. Open one to read what I did and how it turned out.</p>
        </div>
        <ToggleGroup
          aria-label="Show projects in"
          value={[filter]}
          onValueChange={(value) => {
            const next = value[0] as typeof filter | undefined;
            if (next) setFilter(next);
          }}
        >
          {filters.map((f) => (
            <Toggle key={f.value} value={f.value} size={narrow ? 'sm' : 'md'}>
              {f.label}
            </Toggle>
          ))}
        </ToggleGroup>
      </div>
      <p className="docs-sr-only" role="status">
        {shown.length} projects shown
      </p>
      <ul className="pf-grid">
        {shown.map((p) => (
          <li key={p.id}>
            <ProjectCard
              project={p}
              onOpen={(event) => {
                opener.current = event.currentTarget;
                ask.current = false;
                setProject(p);
                setOpen(true);
              }}
            />
          </li>
        ))}
      </ul>
      {/* On a phone the details slide up from the bottom edge; on wider screens they open in a dialog. */}
      {narrow ? (
        <Drawer.Root swipeDirection="down" open={open} onOpenChange={onOpenChange}>
          <Drawer.Portal>
            <Drawer.Backdrop />
            <Drawer.Popup className="pf-detail" finalFocus={finalFocus}>
              <Drawer.Title>{project.title}</Drawer.Title>
              <Drawer.Description>{project.summary}</Drawer.Description>
              <ProjectDetails project={project} />
              <Drawer.Actions>
                <Drawer.Close render={<Button />}>Close</Drawer.Close>
                {askButton}
              </Drawer.Actions>
            </Drawer.Popup>
          </Drawer.Portal>
        </Drawer.Root>
      ) : (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
          <Dialog.Portal>
            <Dialog.Backdrop />
            <Dialog.Popup className="pf-detail" finalFocus={finalFocus}>
              <Dialog.Title>{project.title}</Dialog.Title>
              <Dialog.Description>{project.summary}</Dialog.Description>
              <ProjectDetails project={project} />
              <Dialog.Actions>
                <Dialog.Close render={<Button />}>Close</Dialog.Close>
                {askButton}
              </Dialog.Actions>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" tabIndex={-1} className="pf-section" aria-labelledby="pf-studio-title">
      <div className="pf-section-head">
        <div>
          <p className="pf-kicker">02 · Studio</p>
          <h2 id="pf-studio-title">What I bring to the desk</h2>
          <p className="pf-section-lead">Each channel is a discipline, metered out of ten. The sketchpad is a small instrument made with the same parts as everything on this page: try it.</p>
        </div>
      </div>
      <Rack.Root className="pf-studio-rack">
        <Rack.Row role="group" aria-label="Disciplines" className="pf-skills">
          {skills.map((skill, i) => (
            <ChannelStrip.Root key={skill.name} {...(i === 1 && { tone: 'coral' as const })}>
              <ChannelStrip.Lights>
                <ChannelStrip.Light caption="Daily">
                  <Led lit={skill.use === 'Daily'} tone="success" label={`Daily: ${skill.use === 'Daily' ? 'on' : 'off'}`} />
                </ChannelStrip.Light>
              </ChannelStrip.Lights>
              <ChannelStrip.Level>
                <LevelMeter value={skill.level} min={0} max={10} segments={10} formatValue={(value) => `${value} of 10`} aria-label={`${skill.name} level`} showValue />
              </ChannelStrip.Level>
              <ChannelStrip.Name>{skill.name}</ChannelStrip.Name>
            </ChannelStrip.Root>
          ))}
          <Card.Root variant="module" className="pf-booking">
            <Card.Header>
              <Card.Title id="pf-booking-title">Booked</Card.Title>
              <Card.Description>January to March 2027</Card.Description>
            </Card.Header>
            <Card.Body className="pf-booking-body">
              <Gauge value={60} unit="%" aria-labelledby="pf-booking-title" showValue />
              <p>Room for one more project from March. Short sound jobs fit in sooner.</p>
            </Card.Body>
          </Card.Root>
        </Rack.Row>
        <Sketchpad />
      </Rack.Root>
      <ol className="pf-process" aria-label="How I work">
        {process.map((step, i) => (
          <li key={step.title}>
            <Card.Root className="pf-step">
              <Card.Header>
                <Card.Title>
                  <span className="pf-step-number" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {step.title}
                </Card.Title>
              </Card.Header>
              <Card.Body>{step.body}</Card.Body>
            </Card.Root>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="pf-section" aria-labelledby="pf-experience-title">
      <div className="pf-section-head">
        <div>
          <p className="pf-kicker">03 · Experience</p>
          <h2 id="pf-experience-title">Twelve years, four studios</h2>
        </div>
      </div>
      <div className="pf-experience">
        <Accordion.Root defaultValue={['independent']} className="pf-roles-list">
          {roles.map((role) => (
            <Accordion.Item key={role.value} value={role.value}>
              <Accordion.Header>
                <Accordion.Trigger>
                  <span className="pf-role-head">
                    <span className="pf-role-years">{role.years}</span>
                    <span>
                      {role.title}
                      <span className="pf-muted">, {role.place}</span>
                    </span>
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel>
                <p className="pf-role-body">{role.body}</p>
                <ul className="pf-tags" aria-label="Focus">
                  {role.tags.map((tag) => (
                    <li key={tag}>
                      <Badge>{tag}</Badge>
                    </li>
                  ))}
                </ul>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
        <div className="pf-talks">
          <h3>Talks and writing</h3>
          <Table.Root>
            <Table.Caption className="docs-sr-only">Talks, workshops and writing, newest first</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.Head>Year</Table.Head>
                <Table.Head>Title</Table.Head>
                <Table.Head>Where</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {talks.map((talk) => (
                <Table.Row key={talk.title + talk.kind}>
                  <Table.Cell>{talk.year}</Table.Cell>
                  <Table.Cell>
                    {talk.title}
                    <span className="pf-talk-kind">
                      <span className="docs-sr-only">, </span>
                      {talk.kind}
                    </span>
                  </Table.Cell>
                  <Table.Cell>{talk.where}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </div>
      </div>
    </section>
  );
}

const topics = [
  { value: 'interface', label: 'An interface' },
  { value: 'sound', label: 'Sound' },
  { value: 'both', label: 'Both' },
] as const;
type Topic = (typeof topics)[number]['value'];

interface Draft {
  name: string;
  email: string;
  topic: Topic;
  message: string;
}
type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

function validate(draft: Draft): Errors {
  const errors: Errors = {};
  if (!draft.name.trim()) errors.name = 'Enter your name.';
  if (!draft.email.trim()) errors.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (draft.message.trim().length < 20) errors.message = 'Tell me a little more: at least 20 characters.';
  return errors;
}

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="11" height="11" rx="2.5" />
    <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
  </svg>
);

function Contact({ draft, setDraft }: { draft: Draft; setDraft: (draft: Draft) => void }) {
  const { add } = Toast.useManager();
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const update = (patch: Partial<Draft>) => {
    const next = { ...draft, ...patch };
    setDraft(next);
    if (tried) setErrors(validate(next));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(draft);
    setTried(true);
    setErrors(found);
    const first = (['name', 'email', 'message'] as const).find((key) => found[key]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    add({
      type: 'success',
      title: `Thanks, ${draft.name.trim().split(/\s+/)[0]}`,
      description: 'This is a demo page, so nothing was sent. In a real portfolio, Juno would reply within two days.',
    });
    setDraft({ name: '', email: '', topic: 'both', message: '' });
    setTried(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      add({ type: 'success', title: 'Email address copied' });
    } catch {
      add({ type: 'warning', title: 'Could not copy', description: `Select the address and copy it: ${EMAIL}` });
    }
  };

  return (
    <section id="contact" tabIndex={-1} className="pf-section pf-contact" aria-labelledby="pf-contact-title">
      <div className="pf-contact-intro">
        <p className="pf-kicker">04 · Contact</p>
        <h2 id="pf-contact-title">Have something people will touch or hear?</h2>
        <p className="pf-section-lead">Tell me about it. I take on two or three projects at a time, from a week of sound design to a year-long product.</p>
        <Separator />
        <div className="pf-email">
          <span className="pf-muted">Email</span>
          <span className="pf-email-row">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <Tooltip.Root>
              <Tooltip.Trigger render={<Button size="sm" variant="ghost" aria-label="Copy email address" onClick={copy} />}>
                <CopyIcon />
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Positioner>
                  <Tooltip.Popup>Copy email address</Tooltip.Popup>
                </Tooltip.Positioner>
              </Tooltip.Portal>
            </Tooltip.Root>
          </span>
          <span className="pf-muted">Based in Lisbon, working anywhere in Europe (UTC+0).</span>
        </div>
      </div>
      <Card.Root className="pf-form-card">
        <form ref={form} className="pf-form" noValidate onSubmit={submit} aria-label="Project enquiry">
          <div className="pf-form-row">
            <Field.Root invalid={!!errors.name}>
              <Field.Label>Name</Field.Label>
              <Input name="name" autoComplete="name" value={draft.name} onValueChange={(name) => update({ name })} />
              {errors.name && <Field.Error match>{errors.name}</Field.Error>}
            </Field.Root>
            <Field.Root invalid={!!errors.email}>
              <Field.Label>Email</Field.Label>
              <Input name="email" type="email" autoComplete="email" value={draft.email} onValueChange={(email) => update({ email })} />
              {errors.email && <Field.Error match>{errors.email}</Field.Error>}
            </Field.Root>
          </div>
          <Field.Root>
            <Field.Label>What do you need?</Field.Label>
            <RadioGroup className="pf-topics" value={draft.topic} onValueChange={(topic) => update({ topic: topic as Topic })}>
              {topics.map((t) => (
                <Field.Item key={t.value}>
                  <Field.Label>
                    <Radio value={t.value} />
                    {t.label}
                  </Field.Label>
                </Field.Item>
              ))}
            </RadioGroup>
          </Field.Root>
          <Field.Root invalid={!!errors.message}>
            <Field.Label>About the project</Field.Label>
            <Textarea name="message" rows={5} value={draft.message} onValueChange={(message) => update({ message })} />
            {errors.message ? <Field.Error match>{errors.message}</Field.Error> : <Field.Description>What it is, who it is for, and when you would like it ready.</Field.Description>}
          </Field.Root>
          <div className="pf-form-actions">
            <Button type="submit" variant="primary" size="lg">
              Send the brief
            </Button>
            <span className="pf-muted">A demo: the form checks what you type, then sends nothing.</span>
          </div>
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

export default function PortfolioPage() {
  const [draft, setDraft] = useState<Draft>({ name: '', email: '', topic: 'both', message: '' });

  const onAsk = (project: Project) => {
    const topic: Topic = project.disciplines.includes('interface') && project.disciplines.includes('sound') ? 'both' : project.disciplines.includes('sound') ? 'sound' : 'interface';
    setDraft({ ...draft, topic, message: draft.message || `I saw ${project.title} and I have a project like it: ` });
    window.location.hash = hrefFor(PATH, 'contact');
    // Once the section is in place, the name field takes focus: the form starts there.
    requestAnimationFrame(() => {
      const field = document.querySelector<HTMLInputElement>('#contact input[name="name"]');
      field?.focus({ preventScroll: true });
      scrollToAnchor('contact');
    });
  };

  return (
    <Toast.Provider>
      <div className="pf">
        <PageHeader />
        <main id="main" tabIndex={-1} className="pf-main">
          <Hero />
          <Work onAsk={onAsk} />
          <Studio />
          <Experience />
          <Contact draft={draft} setDraft={setDraft} />
        </main>
        <footer className="pf-footer">
          <p>
            © 2026 {NAME}. A fictional designer, so every project here is made up; the components are real.
          </p>
          <p>
            Built with this design system. <a href={hrefFor('/')}>Read the docs</a> ·{' '}
            <SectionLink>Back to top</SectionLink>
          </p>
        </footer>
      </div>
      <Toast.Portal>
        <Toast.Viewport>
          <Toasts />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
