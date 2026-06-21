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

        if (node.arguments.length !== 1) {
          return;
        }

        const [first] = node.arguments;

        if (first.type !== 'LogicalExpression' && first.operator !== '||') {
          return;
        }

        context.report({
          node,
          message: `Use key1 ? t(key1) : t('key') instead of t(key1 || 'key2')`,
          fix: (fixer) => {
            const source = context.getSourceCode();
            const test = source.getText(first.left);
            const key1 = test;
            const key2 = source.getText(first.right);

            return fixer.replaceText(node, `${test} ? t(${key1}) : t(${key2})`);
          }
        });
      }
    };
  }
};
