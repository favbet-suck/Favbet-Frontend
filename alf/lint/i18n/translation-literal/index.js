import { addLine } from '../add-line.js';
import { addName } from '../add-name.js';

const trim = (a) => a.trimStart();
const PROCESSED = true;

const CWD = process.cwd();
const NAME = 'i18n-keys.json';

export default {
  meta: {
    type: 'problem',
    hasSuggestions: false
  },
  create(context) {
    return {
      TemplateLiteral(node) {
        const { raw } = node.quasis[0].value;

        if (!raw.startsWith('i18n:')) {
          return;
        }

        const keys = raw
          .replace('i18n:\n', '')
          .replace(/- /g, '')
          .split('\n')
          .map(trim)
          .filter(Boolean);

        const name = getFilename(context);
        addName(name, PROCESSED);

        for (const key of keys) {
          addLine(NAME, key);
        }

        context.report({
          node,
          message: `i18n keys list found`
        });
      }
    };
  }
};
function getFilename(context) {
  // ESlint v8.40 deprecated 'context.getFilename()'
  // https://eslint.org/blog/2023/05/eslint-v8.40.0-released/
  const name = context.filename || context.getFilename();
  return name.replace(CWD, '');
}
