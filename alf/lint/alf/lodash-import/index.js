export default {
  meta: {
    type: 'error',
    hasSuggestions: false,
    fixable: 'code'
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        if (!node.source.value.includes('lodash/')) {
          return;
        }

        context.report({
          node,
          message: `Use 'import {method} from 'lodash-es' instead of 'import method from 'lodash/method'`,
          fix: (fixer) => {
            const source = context.getSourceCode();
            const [spec] = node.specifiers;
            const local = source.getText(spec.local);
            const value = node.source.value.replace('lodash/', '');

            if (local !== value) {
              return fixer.replaceText(
                node,
                `import {${value} as ${local}} from 'lodash-es'`
              );
            }

            return fixer.replaceText(
              node,
              `import {${local}} from 'lodash-es'`
            );
          }
        });
      }
    };
  }
};
