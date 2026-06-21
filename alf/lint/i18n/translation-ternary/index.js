export default {
  meta: {
    type: 'error',
    hasSuggestions: false,
    fixable: true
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

        if (first.type !== 'ConditionalExpression') {
          return;
        }

        context.report({
          node,
          message: `Use test ? t('key1') : t('key') instead of t(test ? 'key1' : 'key2')`,
          fix: (fixer) => {
            const source = context.getSourceCode();
            const test = source.getText(first.test);
            const key1 = source.getText(first.consequent);
            const key2 = source.getText(first.alternate);

            return fixer.replaceText(node, `${test} ? t(${key1}) : t(${key2})`);
          }
        });
      }
    };
  }
};
