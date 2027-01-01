/**
 * Reads every component's props from its source, so the API tables in the docs cannot drift from the
 * code: names, types, optionality and TSDoc come from the `*Props` interfaces, defaults from the
 * destructuring in the component function. Exposed as the virtual module `virtual:fader-props`.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import type { Plugin } from 'vite';

export interface PropDoc {
  name: string;
  type: string;
  required: boolean;
  default?: string;
  description: string;
}

export interface PropsGroup {
  /** What the group documents: `Button`, `Slider.Thumb`, or several parts that share one props interface (`Card.Header, Card.Body`). */
  name: string;
  /** What the props are added to: the Base UI part or native element the component forwards the rest to. */
  extendsText?: string;
  props: PropDoc[];
}

const clean = (text: string) => text.replace(/\s+/g, ' ').trim();

/** The members of a union of string literals and plain names; any other type is one member, whole. */
function membersOf(type: string): string[] {
  const members = type.split(/\s*\|\s*/);
  return members.every((member) => /^('[^'|]*'|[\w.]+)$/.test(member)) ? members : [type];
}

/** A part whose props type is an alias of another component's props interface (`AlertDialogPopupProps = DialogPopupProps`). */
interface AliasedPart {
  label: string;
  target: string;
}

interface Parsed {
  groups: PropsGroup[];
  /** Each `*Props` interface of the file, by name, as a group without its label, so other components can reuse it. */
  byInterface: Map<string, Omit<PropsGroup, 'name'>>;
  aliased: AliasedPart[];
}

function parseComponent(folder: string, file: string): Parsed {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const aliases = new Map<string, string>();
  const aliasNodes = new Map<string, ts.TypeNode>();
  const interfaces = new Map<string, ts.InterfaceDeclaration>();
  const defaults = new Map<string, Map<string, string>>(); // props interface -> prop -> default
  const functionsOf = new Map<string, string[]>(); // props interface -> function names, in source order
  const exportedFunctions = new Set<string>();
  // Function name -> the part name it is exported as, from `export const Card = { Root: CardRoot, Header: CardHeader }`.
  const partOf = new Map<string, string>();

  const defaultsOf = (pattern: ts.ObjectBindingPattern) => {
    const found = new Map<string, string>();
    for (const element of pattern.elements) {
      if (element.initializer) found.set((element.propertyName ?? element.name).getText(source), element.initializer.getText(source));
    }
    return found;
  };

  const constants = new Map<string, string>(); // module constant -> its literal value
  for (const node of source.statements) {
    if (ts.isVariableStatement(node) && node.declarationList.flags & ts.NodeFlags.Const) {
      for (const d of node.declarationList.declarations) {
        if (ts.isIdentifier(d.name) && d.initializer && (ts.isNumericLiteral(d.initializer) || ts.isStringLiteral(d.initializer))) constants.set(d.name.text, d.initializer.getText(source));
      }
    }
    if (ts.isTypeAliasDeclaration(node)) {
      aliases.set(node.name.text, clean(node.type.getText(source)));
      aliasNodes.set(node.name.text, node.type);
    } else if (ts.isInterfaceDeclaration(node)) interfaces.set(node.name.text, node);
    else if (ts.isFunctionDeclaration(node) && node.name) {
      if (node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) exportedFunctions.add(node.name.text);
      const param = node.parameters[0];
      const typeNode = param?.type;
      if (param && typeNode && ts.isTypeReferenceNode(typeNode)) {
        const propsName = typeNode.typeName.getText(source);
        functionsOf.set(propsName, [...(functionsOf.get(propsName) ?? []), node.name.text]);
        let found = new Map<string, string>();
        if (ts.isObjectBindingPattern(param.name)) found = defaultsOf(param.name);
        else if (ts.isIdentifier(param.name)) {
          // `function LevelMeter(props: LevelMeterProps) { const { size = 'instrument', ... } = props; }`
          const paramName = param.name.text;
          for (const statement of node.body?.statements ?? []) {
            if (!ts.isVariableStatement(statement)) continue;
            for (const d of statement.declarationList.declarations) {
              if (ts.isObjectBindingPattern(d.name) && d.initializer && ts.isIdentifier(d.initializer) && d.initializer.text === paramName) found = defaultsOf(d.name);
            }
          }
        }
        defaults.set(propsName, found);
      }
    } else if (
      ts.isVariableStatement(node) &&
      node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword) &&
      node.declarationList.declarations.some((d) => d.initializer && ts.isObjectLiteralExpression(d.initializer))
    ) {
      for (const declaration of node.declarationList.declarations) {
        if (!declaration.initializer || !ts.isObjectLiteralExpression(declaration.initializer)) continue;
        for (const property of declaration.initializer.properties) {
          if (ts.isShorthandPropertyAssignment(property)) partOf.set(property.name.text, property.name.text);
          else if (ts.isPropertyAssignment(property) && ts.isIdentifier(property.initializer)) partOf.set(property.initializer.text, property.name.getText(source));
        }
      }
    }
  }

  // A compound part is named as it is used (`Field.Error`), not after its function (`ErrorMessage`).
  const labelOf = (name: string) => {
    const fns = functionsOf.get(name) ?? [];
    const parts = fns.filter((fn) => !exportedFunctions.has(fn)).flatMap((fn) => (partOf.has(fn) ? [`${folder}.${partOf.get(fn)}`] : []));
    return parts.length > 0 ? parts.join(', ') : (fns[0] ?? name.replace(/Props$/, ''));
  };

  const propsOf = (members: ts.NodeArray<ts.TypeElement>, defaultsKey: string): PropDoc[] =>
    members.filter(ts.isPropertySignature).map((member) => {
      const propName = member.name.getText(source);
      let type = clean(member.type?.getText(source) ?? 'unknown');
      // An optional prop takes `undefined` anyway: `formatValue?: LevelMeterFormatValue | undefined` reads as the function type.
      if (member.questionToken) type = type.replace(/\s*\|\s*undefined$/, '');
      type = aliases.get(type) ?? type;
      const jsDoc = (member as ts.Node & { jsDoc?: ts.JSDoc[] }).jsDoc?.[0];
      const description = clean(jsDoc ? (ts.getTextOfJSDocComment(jsDoc.comment) ?? '') : '');
      const written = defaults.get(defaultsKey)?.get(propName);
      // A default that names a module constant (`segments = DEFAULT_SEGMENTS`) shows its value.
      const def = written && constants.has(written) ? constants.get(written) : written;
      return { name: propName, type, required: !member.questionToken, ...(def ? { default: def } : {}), description };
    });

  // A heritage clause that names a local alias (`Omit<BaseRootProps, ...>`) is shown with the alias spelled out,
  // so the table can say which Base UI part the rest goes to.
  const extendsOf = (node: ts.InterfaceDeclaration) => {
    const heritage = node.heritageClauses?.[0]?.types[0];
    if (!heritage) return undefined;
    return clean(heritage.getText(source)).replace(/\b\w+\b/g, (word) => {
      const target = aliases.get(word);
      return target && /\bComponentProps</.test(target) ? target : word;
    });
  };

  // A props type made of several local types (`LevelMeterOwnProps & LevelMeterName & (Bar | Grille)`)
  // is documented as one table. A prop in only some branches of a union is optional; a `never` prop is left out.
  const consumed = new Set<string>();
  interface Composed {
    props: Map<string, PropDoc>;
    extendsText?: string;
  }
  // `used` collects the interfaces read; they lose their own table only if the whole type could be read.
  const compose = (node: ts.TypeNode, defaultsKey: string, used: Set<string>): Composed | undefined => {
    if (ts.isParenthesizedTypeNode(node)) return compose(node.type, defaultsKey, used);
    if (ts.isTypeLiteralNode(node)) return { props: new Map(propsOf(node.members, defaultsKey).map((p) => [p.name, p])) };
    if (ts.isTypeReferenceNode(node) && !node.typeArguments) {
      const name = node.typeName.getText(source);
      const declaration = interfaces.get(name);
      if (declaration) {
        used.add(name);
        const extendsText = extendsOf(declaration);
        return { props: new Map(propsOf(declaration.members, defaultsKey).map((p) => [p.name, p])), ...(extendsText ? { extendsText } : {}) };
      }
      const alias = aliasNodes.get(name);
      return alias ? compose(alias, defaultsKey, used) : undefined;
    }
    if (ts.isIntersectionTypeNode(node) || ts.isUnionTypeNode(node)) {
      const branches = node.types.map((type) => compose(type, defaultsKey, used));
      if (branches.some((b) => !b)) return undefined;
      const all = branches as Composed[];
      const props = new Map<string, PropDoc>();
      for (const branch of all) {
        for (const [name, prop] of branch.props) {
          const seen = props.get(name);
          if (!seen || (seen.type === 'never' && prop.type !== 'never')) props.set(name, { ...prop, description: prop.description || seen?.description || '' });
          else if (!seen.description && prop.description) props.set(name, { ...seen, description: prop.description });
        }
      }
      if (ts.isUnionTypeNode(node)) {
        for (const [name, prop] of props) {
          const requiredEverywhere = all.every((b) => b.props.get(name)?.required && b.props.get(name)?.type !== 'never');
          // The branches' types, joined: `variant: 'bar'` and `variant: 'grille'` read `'bar' | 'grille'`.
          // A member named by several branches is listed once: `'a' | 'b'` and `'b' | 'c'` read `'a' | 'b' | 'c'`.
          const types = [
            ...new Set(
              all.flatMap((b) => {
                const type = b.props.get(name)?.type.replace(/\s*\|\s*undefined$/, '');
                return type && type !== 'never' ? membersOf(aliases.get(type) ?? type) : [];
              }),
            ),
          ];
          const type = types.length === 2 && types.includes('true') && types.includes('false') ? 'boolean' : types.join(' | ');
          props.set(name, { ...prop, type, required: requiredEverywhere });
        }
      }
      const extendsText = all.find((b) => b.extendsText)?.extendsText;
      return { props, ...(extendsText ? { extendsText } : {}) };
    }
    return undefined;
  };

  const composed: PropsGroup[] = [];
  for (const [name, node] of aliasNodes) {
    if (!name.endsWith('Props') || !functionsOf.has(name) || !(ts.isIntersectionTypeNode(node) || ts.isUnionTypeNode(node))) continue;
    const used = new Set<string>();
    const result = compose(node, name, used);
    if (!result) continue;
    for (const interfaceName of used) consumed.add(interfaceName);
    const props = [...result.props.values()].filter((p) => p.type !== 'never');
    composed.push({ name: labelOf(name), ...(result.extendsText ? { extendsText: result.extendsText } : {}), props });
  }

  const groups: PropsGroup[] = [];
  const byInterface = new Map<string, Omit<PropsGroup, 'name'>>();
  for (const [name, node] of interfaces) {
    if (!name.endsWith('Props')) continue;
    const extendsText = extendsOf(node);
    const group = { ...(extendsText ? { extendsText } : {}), props: propsOf(node.members, name) };
    byInterface.set(name, group);
    if (!consumed.has(name)) groups.push({ name: labelOf(name), ...group });
  }
  groups.push(...composed);

  // `type AlertDialogPopupProps = DialogPopupProps`: the part takes another component's props as they are.
  const aliased: AliasedPart[] = [];
  for (const [name, target] of aliases) {
    if (name.endsWith('Props') && /^\w+Props$/.test(target) && !interfaces.has(target) && functionsOf.has(name)) aliased.push({ label: labelOf(name), target });
  }
  return { groups, byInterface, aliased };
}

export function propsPlugin(componentsDir: string): Plugin {
  const id = 'virtual:fader-props';
  const resolved = `\0${id}`;
  return {
    name: 'fader-docs-props',
    resolveId: (requested) => (requested === id ? resolved : undefined),
    load(requested) {
      if (requested !== resolved) return undefined;
      const parsed = new Map<string, Parsed>();
      for (const folder of readdirSync(componentsDir)) {
        const file = join(componentsDir, folder, `${folder}.tsx`);
        if (!existsSync(file)) continue;
        this.addWatchFile(file);
        parsed.set(folder, parseComponent(folder, file));
      }
      const interfaces = new Map([...parsed.values()].flatMap((p) => [...p.byInterface]));
      const all: Record<string, PropsGroup[]> = {};
      for (const [folder, { groups, aliased }] of parsed) {
        const borrowed = aliased.flatMap(({ label, target }) => {
          const group = interfaces.get(target);
          return group ? [{ name: label, ...group }] : [];
        });
        all[folder] = [...groups, ...borrowed];
      }
      return `export default ${JSON.stringify(all)};`;
    },
  };
}
