import fader from 'virtual:fader-props';
import type { PropsGroup } from '../../plugins/props.ts';
import { Badge } from 'fader-ui';
import { Inline } from '../lib/inline.tsx';

const BASE_UI = 'https://base-ui.com/react/components';
const kebab = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
/** Base UI documents some parts on another part's page: RadioGroup is on the Radio page. */
const pageOf = (component: string) => (component === 'RadioGroup' ? 'radio' : kebab(component));

/** Says what the component forwards its other props to, in plain words, from its `extends` clause. */
function describeExtends(text: string | undefined) {
  if (!text) return null;
  // `ComponentProps<typeof BaseSlider.Thumb>`, or Base UI's generic props types (`BaseRadio.Root.Props<Value>`).
  const part = /typeof\s+(?:Base)?(\w+)(?:\.(\w+))?/.exec(text) ?? /\bBase(\w+)(?:\.(\w+))?\.Props\b/.exec(text);
  if (part?.[1]) {
    const [, component, sub] = part;
    const name = sub ? `${component}.${sub}` : component;
    return (
      <>
        Every other prop goes to Base UI&rsquo;s{' '}
        <a href={`${BASE_UI}/${pageOf(component ?? '')}`} target="_blank" rel="noreferrer">
          {name}
        </a>
        , so its props, events and data attributes work here too.
      </>
    );
  }
  const native = /ComponentProps<'(\w+)'>/.exec(text);
  if (native) {
    return (
      <>
        Every other prop goes to the native <code>&lt;{native[1]}&gt;</code> element.
      </>
    );
  }
  return null;
}

export function PropsTable({ folder }: { folder: string }) {
  const groups: PropsGroup[] = fader[folder] ?? [];
  return (
    <>
      {groups.map((group) => (
        <div key={group.name} className="docs-props">
          <h3 className="docs-props-title">
            <code>{group.name}</code>
          </h3>
          <p className="docs-props-extends">{describeExtends(group.extendsText)}</p>
          <div className="docs-table-wrap" role="region" aria-label={`${group.name} props`} tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Prop</th>
                  <th scope="col">Type</th>
                  <th scope="col">Default</th>
                </tr>
              </thead>
              <tbody>
                {group.props.map((prop) => (
                  <tr key={prop.name}>
                    <th scope="row">
                      <code>{prop.name}</code>
                      {prop.required ? <Badge tone="warning">required</Badge> : null}
                    </th>
                    <td>
                      <code className="docs-type">{prop.type}</code>
                      {prop.description ? (
                        <p>
                          <Inline>{prop.description}</Inline>
                        </p>
                      ) : null}
                    </td>
                    <td>
                      {prop.default ? (
                        <code>{prop.default}</code>
                      ) : (
                        <>
                          <span aria-hidden="true">&mdash;</span>
                          <span className="docs-sr-only">No default</span>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </>
  );
}
