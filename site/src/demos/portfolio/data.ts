/*
 * The content of the portfolio demo. Juno Halvorsen, the studios and the projects are fictional:
 * the page shows how fader-ui reads in a real product, not anyone's actual work.
 */
import { harbour, loom, platform, radio, recorder, tidewell } from './images.ts';

export type Discipline = 'interface' | 'sound' | 'hardware';

export const disciplines: { value: Discipline; label: string; tone: 'teal' | 'coral' | 'orange' }[] = [
  { value: 'interface', label: 'Interface', tone: 'teal' },
  { value: 'sound', label: 'Sound', tone: 'coral' },
  { value: 'hardware', label: 'Hardware', tone: 'orange' },
];

export interface Project {
  id: string;
  title: string;
  client: string;
  year: number;
  summary: string;
  disciplines: Discipline[];
  image: { src: string; alt: string; variant: 'print' | 'screen'; tilt?: 'left' | 'right' };
  role: string;
  did: string[];
  outcome: string;
}

export const projects: Project[] = [
  {
    id: 'tidewell',
    title: 'Tidewell',
    client: 'Tidewell Audio',
    year: 2026,
    summary: 'A tablet synthesizer that you play with two thumbs, built around one big wave you can bend.',
    disciplines: ['interface', 'sound'],
    image: { src: tidewell, alt: 'A dark screen showing two waveforms over a grid, with four round knobs below', variant: 'screen' },
    role: 'Lead interface and sound designer, with two engineers.',
    did: ['Designed the play surface and its gestures', 'Made the factory sound bank (128 patches)', 'Ran play tests with twelve musicians'],
    outcome: 'Shipped in March 2026. People keep it open for an average of 26 minutes a session.',
  },
  {
    id: 'platform',
    title: 'Platform voice',
    client: 'Northline Rail',
    year: 2025,
    summary: 'Departure signs and chimes for a regional railway, so that every train announces itself the same way.',
    disciplines: ['sound', 'hardware'],
    image: { src: platform, alt: 'A railway platform at dusk under a dot-matrix sign with orange lights', variant: 'print', tilt: 'left' },
    role: 'Sound designer and signage consultant.',
    did: ['Wrote a family of four chimes, one per kind of message', 'Set the dot-matrix type and its brightness for daylight', 'Tested the chimes on the noisiest platform of the line'],
    outcome: 'Installed in 41 stations. Missed-connection complaints fell by a fifth in the first year.',
  },
  {
    id: 'recorder',
    title: 'FR-2 field recorder',
    client: 'Fernhill Instruments',
    year: 2025,
    summary: 'A pocket recorder with two knobs, one button and a screen that only shows what you need outdoors.',
    disciplines: ['hardware', 'interface'],
    image: { src: recorder, alt: 'A cream pocket recorder seen from above, with a small screen, two knobs and a red button', variant: 'print' },
    role: 'Interaction designer for the panel and its firmware screens.',
    did: ['Cut the menu from 46 items to 9', 'Drew the panel layout and the legends', 'Prototyped the screens on the real display'],
    outcome: 'Reviewers called it the recorder you can use with gloves on.',
  },
  {
    id: 'radio',
    title: 'Slow radio',
    client: 'Studio Ondas',
    year: 2024,
    summary: 'A night-time radio app that drifts between stations instead of jumping, with a tuner you can feel.',
    disciplines: ['interface', 'sound'],
    image: { src: radio, alt: 'A night sky with a crescent moon above a row of violet frequency bars and a tuning cursor', variant: 'screen' },
    role: 'Product designer, from the first sketch to launch.',
    did: ['Designed the drifting tuner and its haptics', 'Made the static and noise beds between stations', 'Wrote the onboarding in four screens'],
    outcome: 'Featured in two app stores. Most listening happens after 11 pm, as planned.',
  },
  {
    id: 'harbour',
    title: 'Harbour chimes',
    client: 'Quayside Ferries',
    year: 2023,
    summary: 'A sound identity for a ferry terminal: boarding calls tuned to the bells already on the quay.',
    disciplines: ['sound'],
    image: { src: harbour, alt: 'A ferry on a calm sea under a low orange sun, with three bells hanging on the right', variant: 'print', tilt: 'right' },
    role: 'Sound designer.',
    did: ['Recorded the quay bells and tuned the calls to them', 'Designed calls that stay clear over engine noise', 'Wrote the guide for the announcers'],
    outcome: 'In use at three terminals. Passengers say the terminal sounds calmer.',
  },
  {
    id: 'loom',
    title: 'Loom',
    client: 'A children’s museum',
    year: 2023,
    summary: 'A music toy with four soft buttons that children of every ability can play together.',
    disciplines: ['hardware', 'sound', 'interface'],
    image: { src: loom, alt: 'A dark box with four big soft buttons in teal, coral, orange and violet', variant: 'print' },
    role: 'Designer and researcher, with a special-needs school.',
    did: ['Ran six workshops with children and teachers', 'Designed the buttons for a whole palm or one finger', 'Made sounds that never clash, whatever is pressed'],
    outcome: 'Two units in the museum’s sound room; the school built a third.',
  },
];

export interface Role {
  value: string;
  years: string;
  title: string;
  place: string;
  body: string;
  tags: string[];
}

export const roles: Role[] = [
  {
    value: 'independent',
    years: '2023 – now',
    title: 'Independent interface and sound designer',
    place: 'Lisbon',
    body: 'I work with small teams on products that people touch and hear: instruments, apps, signage and toys. Usually from the first sketch to the release.',
    tags: ['Product design', 'Sound identity', 'Prototyping'],
  },
  {
    value: 'fernhill',
    years: '2019 – 2023',
    title: 'Lead sound designer',
    place: 'Fernhill Instruments',
    body: 'Led a team of three on the sounds and panels of four hardware synthesizers, and set up the listening tests every product went through.',
    tags: ['Hardware', 'Team lead', 'Synthesis'],
  },
  {
    value: 'quayside',
    years: '2016 – 2019',
    title: 'Interaction designer',
    place: 'Quayside Interactive',
    body: 'Designed kiosks, museum installations and their sounds. Learned to make an interface understood by a crowd in a few seconds.',
    tags: ['Installations', 'Kiosks'],
  },
  {
    value: 'ondas',
    years: '2014 – 2016',
    title: 'Sound assistant',
    place: 'Studio Ondas',
    body: 'Edited dialogue and recorded effects for documentaries and radio. Still my favourite way to learn how a room sounds.',
    tags: ['Post-production', 'Field recording'],
  },
];

export const talks = [
  { year: 2026, title: 'Interfaces you can hear', kind: 'Talk', where: 'Sound and Interface Days, Porto' },
  { year: 2025, title: 'Designing with silence', kind: 'Workshop', where: 'School of Arts, Lisbon' },
  { year: 2025, title: 'Platform voice', kind: 'Shortlist', where: 'Public Design Review' },
  { year: 2024, title: 'Knobs are not nostalgia', kind: 'Essay', where: 'Panel Notes, issue 12' },
] as const;

/** The disciplines as channels: a level out of ten, and whether the skill is in use every day. */
export const skills = [
  { name: 'Interface', level: 9, daily: true },
  { name: 'Sound', level: 9, daily: true },
  { name: 'Prototypes', level: 7, daily: false },
  { name: 'Research', level: 6, daily: false },
] as const;

export const process = [
  { title: 'Listen', body: 'I start where the product will live: a platform, a pocket, a bedroom at night. I record it and watch people in it.' },
  { title: 'Sketch', body: 'Paper, foam and quick sounds. Ten rough ideas are cheaper than one polished wrong one.' },
  { title: 'Build', body: 'A working prototype in the real material, on the real screen, in the real room, as early as possible.' },
  { title: 'Tune', body: 'Small changes, tested with the people who will use it, until nobody needs the manual.' },
] as const;
