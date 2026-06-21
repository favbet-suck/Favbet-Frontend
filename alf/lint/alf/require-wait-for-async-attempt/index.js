function isAsyncAttemptCall(node) {
  return (
    node.type === 'CallExpression' &&
    node.callee.type === 'Identifier' &&
    node.callee.name === 'asyncAttempt'
  );
}

export default {
  meta: {
    type: 'error',
    hasSuggestions: false,
    fixable: 'code'
  },
  create(context) {
    return {
      CallExpression(node) {
        if (
          isAsyncAttemptCall(node) &&
          node.parent?.type === 'MemberExpression' &&
          node.parent.property.type === 'Identifier' &&
          ['then', 'catch'].includes(node.parent.property.name)
        ) {
          return;
        }

        if (!isAsyncAttemptCall(node)) {
          return;
        }

        if (
          ['AwaitExpression', 'ReturnStatement'].includes(node.parent?.type)
        ) {
          return;
        }

        context.report({
          node,
          message: 'Do not use asyncAttempt without any promise resolver',
          fix(fixer) {
            return fixer.insertTextBefore(node, 'await ');
          }
        });
      }
    };
  }
};
