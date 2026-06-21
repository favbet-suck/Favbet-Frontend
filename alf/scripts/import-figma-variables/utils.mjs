export class CssVariablesMerger {
  constructor(content) {
    this.#lines = content.split('\n');
    this.#newLines = [];
  }

  #lines;
  #newLines;

  setVariable(name, value) {
    const prettyValue = this.#prettifyValue(value);
    const wrappedName = `--${name}:`;
    const index = this.#lines.findIndex((line) => line.includes(wrappedName));

    if (index !== -1) {
      const line = this.#lines[index];
      this.#lines[index] = line.replace(
        new RegExp(`${wrappedName}.*$`, 'ig'),
        `${wrappedName} ${prettyValue}`
      );
    } else {
      this.#newLines.push(`  ${wrappedName} ${prettyValue}`);
    }
  }

  #prettifyValue(value) {
    if (value.match(/^#[\da-f]+;$/i)) {
      return value.toLowerCase();
    }

    return value;
  }

  generate() {
    const closingBracketLineIndex = this.#lines.findLastIndex((line) =>
      line.includes('}')
    );

    if (closingBracketLineIndex === -1) {
      throw new Error('No closing bracket found - file probably broken');
    }

    if (this.#newLines.length > 0) {
      return [
        ...this.#lines.slice(0, closingBracketLineIndex),
        `\n${this.#newLines.join('\n')}`,
        ...this.#lines.slice(closingBracketLineIndex)
      ].join('\n');
    }

    return this.#lines.join('\n');
  }
}

const parseFigmaVariables = (content) => {
  const lines = content
    .split(/\r\n|[\n\r\u2028\u2029]/g)
    .map((line) => line.trim());
  const variables = new Map();

  for (const line of lines) {
    if (!line.startsWith('--')) {
      continue;
    }

    const match = line.match(/--(?<name>[-\w]+):\s*(?<value>.+$)/);

    if (!match || !match.groups) {
      continue;
    }

    const { name, value } = match.groups;
    variables.set(name, value);
  }

  return variables;
};

export const mergeCSSVariables = (sourceContent, targetContent) => {
  const figmaCssVariables = parseFigmaVariables(sourceContent);
  const cssVariablesMerger = new CssVariablesMerger(targetContent);

  for (const [name, value] of figmaCssVariables) {
    cssVariablesMerger.setVariable(name, value);
  }

  return cssVariablesMerger.generate();
};
