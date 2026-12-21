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

function parseComponent(folder: string, file: string): PropsGroup[] {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const aliases = new Map<string, string>();
  const interfaces = new Map<string, ts.InterfaceDeclaration>();
  const defaults = new Map<string, Map<string, string>>(); // props interface -> prop -> default
  const functionsOf = new Map<string, string[]>(); // props interface -> function names, in source order
  const exportedFunctions = new Set<string>();
  // Function name -> the part name it is exported as, from `export const Card = { Root: CardRoot, Header: CardHeader }`.
  const partOf = new Map<string, string>();

  for (const node of source.statements) {
    if (ts.isTypeAliasDeclaration(node)) aliases.set(node.name.text, clean(node.type.getText(source)));
    else if (ts.isInterfaceDeclaration(node)) interfaces.set(node.name.text, node);
    else if (ts.isFunctionDeclaration(node) && node.name) {
      if (node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) exportedFunctions.add(node.name.text);
      const param = node.parameters[0];
      const typeNode = param?.type;
      if (param && typeNode && ts.isTypeReferenceNode(typeNode)) {
        const propsName = typeNode.typeName.getText(source);
        functionsOf.set(propsName, [...(functionsOf.get(propsName) ?? []), node.name.text]);
        const found = new Map<string, string>();
        if (ts.isObjectBindingPattern(param.name)) {
          for (const element of param.name.elements) {
            if (element.initializer) found.set((element.propertyName ?? element.name).getText(source), element.initializer.getText(source));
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

  const groups: PropsGroup[] = [];
  for (const [name, node] of interfaces) {
    if (!name.endsWith('Props')) continue;
    const fns = functionsOf.get(name) ?? [];
    // A compound part is named as it is used (`Field.Error`), not after its function (`ErrorMessage`).
    const parts = fns.filter((fn) => !exportedFunctions.has(fn)).flatMap((fn) => (partOf.has(fn) ? [`${folder}.${partOf.get(fn)}`] : []));
    const label = parts.length > 0 ? parts.join(', ') : (fns[0] ?? name.replace(/Props$/, ''));
    const props: PropDoc[] = node.members.filter(ts.isPropertySignature).map((member) => {
      const propName = member.name.getText(source);
      let type = clean(member.type?.getText(source) ?? 'unknown');
      type = aliases.get(type) ?? type;
      const jsDoc = (member as ts.Node & { jsDoc?: ts.JSDoc[] }).jsDoc?.[0];
      const description = clean(jsDoc ? (ts.getTextOfJSDocComment(jsDoc.comment) ?? '') : '');
      const def = defaults.get(name)?.get(propName);
      return { name: propName, type, required: !member.questionToken, ...(def ? { default: def } : {}), description };
    });
    const heritage = node.heritageClauses?.[0]?.types[0];
    groups.push({ name: label, ...(heritage ? { extendsText: clean(heritage.getText(source)) } : {}), props });
  }
  return groups;
}

export function propsPlugin(componentsDir: string): Plugin {
  const id = 'virtual:fader-props';
  const resolved = `\0${id}`;
  return {
    name: 'fader-docs-props',
    resolveId: (requested) => (requested === id ? resolved : undefined),
    load(requested) {
      if (requested !== resolved) return undefined;
      const all: Record<string, PropsGroup[]> = {};
      for (const folder of readdirSync(componentsDir)) {
        const file = join(componentsDir, folder, `${folder}.tsx`);
        if (!existsSync(file)) continue;
        this.addWatchFile(file);
        all[folder] = parseComponent(folder, file);
      }
      return `export default ${JSON.stringify(all)};`;
    },
  };
}
