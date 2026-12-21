# Component API

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as in RFC 2119 and RFC 8174. `AGENTS.md` rule 12 carries the short form.

## Shape

1. One folder per exported component: `src/components/<Component>/` with `<Component>.tsx`, `<Component>.module.css`, `<Component>.stories.tsx`, `index.ts`, and `<Component>.test.tsx` when the testing standard calls for one. `index.ts` exports the component and its prop types.
2. Simple components are a single function (`<Keycap>`). Components whose Base UI part is compound stay compound, with our parts attached as properties (`<Dialog.Root>`, `<Dialog.Popup>`), so consumers can compose them.
3. Props extend the Base UI part's props (`ComponentProps<typeof Toggle>`), minus what we own (`className`, `render` when we fix the element, `children` when we type it). Forward everything else to the Base UI part.
4. `className` is accepted as a string and appended after ours. Consumers override styles through their own (unlayered) CSS, our `fader-<component>-<class>` class names, or tokens.
5. Variants are typed string unions (`tone?: 'cream' | 'ink' | 'teal' | 'coral' | 'orange' | 'lilac'`) with a default, rendered as `data-*` attributes. Prefer a few meaningful variants over many flags.
6. Components are function components; React 19 passes `ref` as a prop, so no `forwardRef`.
7. Each component has a TSDoc comment that says what it is in one or two sentences, and each prop we add has one.

## Naming

- Names describe the thing in plain words: `Keycap`, `Knob`, `Fader`, `Led`, `LevelMeter`, `FlipClock`, `DotMatrix`.
- Parity components use the generic name for their kind (`Button`, `Select`, `Tabs`); the catalogue (`parity/catalog.ts`) records the name.
- No product or brand names in component, prop or story names.

## Behaviour

- Controlled and uncontrolled both work where Base UI supports both (`value`/`defaultValue`, `pressed`/`defaultPressed`).
- Components do not fetch, read the clock, or touch global state. Anything time-based (a clock display) takes its value as a prop.
- Every component renders in both themes and in a right-to-left container without extra props.
