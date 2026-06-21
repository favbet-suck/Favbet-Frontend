import { addLine } from '../add-line.js';
import { addName } from '../add-name.js';

const { WRITE } = process.env;

const CWD = process.cwd();
export default {
  meta: {
    type: 'suggestion',
    hasSuggestions: false,

    messages: {
      translationKey: `Translation key found: '{{ key }}'`
    }
  },
  create(context) {
    return {
      CallExpression(node) {
        if (node.callee.name !== 't') {
          return;
        }
        if (!node.arguments.length) {
          return;
        }

        const [first] = node.arguments;
        const value = parseValue(first);

        if (!value) {
          const { line, column } = node.loc.start;
          const sourceCode = context.getSourceCode();
          const source = sourceCode.getText(node);
          const filename = getFilename(context);
          const name = `${filename}:${line}:${column} ${source}`;

          if (WRITE) {
            addLine('i18n-issues.json', name);
            addName(filename);
          }

          return;
        }

        if (WRITE) {
          addLine('i18n-keys.json', value);
        }

        context.report({
          node,
          messageId: 'translationKey',
          data: {
            key: value
          }
        });
      }
    };
  }
};

function parseValue(node) {
  if (node.type === 'Literal') {
    return node.value;
  }
  if (node.type === 'TemplateLiteral') {
    return node.quasis[0].value.cooked;
  }

  return '';
}

function getFilename(context) {
  // ESlint v8.40 deprecated 'context.getFilename()'
  // https://eslint.org/blog/2023/05/eslint-v8.40.0-released/
  const name = context.filename || context.getFilename();
  return name.replace(CWD, '');
}
