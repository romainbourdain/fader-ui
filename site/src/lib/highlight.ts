/**
 * A small syntax highlighter for the code the docs show. It is not a parser: it colours comments,
 * strings, keywords, JSX tags and attributes, numbers and CSS custom properties, which is enough to
 * read an example. Output is plain data that the CodeBlock renders as React elements.
 */
export type TokenKind = 'comment' | 'string' | 'keyword' | 'tag' | 'attr' | 'number' | 'plain';
export interface Token {
  kind: TokenKind;
  text: string;
}
export type Language = 'tsx' | 'css' | 'bash';

type Rule = [Exclude<TokenKind, 'plain'>, RegExp];

const STRING = /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/y;

const rules: Record<Language, Rule[]> = {
  tsx: [
    ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\/|\{\/\*[\s\S]*?\*\/\}/y],
    ['string', STRING],
    ['keyword', /=>/y],
    ['tag', /<\/?(?:[A-Za-z][\w.-]*)?|\/?>/y],
    ['keyword', /\b(?:import|export|from|const|let|function|return|type|interface|default|as|typeof|extends|if|else|new|true|false|null|undefined|async|await|void)\b/y],
    ['number', /\b\d[\d._]*\b/y],
    ['attr', /[A-Za-z_][\w-]*(?==)/y],
  ],
  css: [
    ['comment', /\/\*[\s\S]*?\*\//y],
    ['string', STRING],
    ['keyword', /@[\w-]+|\b(?:var|calc|color-mix|rgb)\b(?=\()/y],
    ['attr', /--[\w-]+|\[[\w-]+(?:=[^\]]*)?\]/y],
    ['number', /-?\b\d[\d.]*(?:rem|em|ms|s|%|px)?/y],
  ],
  bash: [
    ['comment', /#[^\n]*/y],
    ['string', STRING],
    ['keyword', /\b(?:bun|npm|pnpm|yarn|npx|add|install|run)\b/y],
    ['attr', /--?[A-Za-z][\w-]*/y],
  ],
};

export function highlight(code: string, language: Language): Token[] {
  const list = rules[language];
  const tokens: Token[] = [];
  let plain = '';
  const flush = () => {
    if (plain) tokens.push({ kind: 'plain', text: plain });
    plain = '';
  };
  let i = 0;
  scan: while (i < code.length) {
    for (const [kind, pattern] of list) {
      pattern.lastIndex = i;
      const match = pattern.exec(code);
      if (match && match[0].length > 0) {
        flush();
        tokens.push({ kind, text: match[0] });
        i += match[0].length;
        continue scan;
      }
    }
    // Words are consumed whole so a keyword is never found inside an identifier.
    const word = /[A-Za-z_$][\w$]*/y;
    word.lastIndex = i;
    const found = word.exec(code);
    const step = found ? found[0].length : 1;
    plain += code.slice(i, i + step);
    i += step;
  }
  flush();
  return tokens;
}
