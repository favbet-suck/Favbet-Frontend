module.exports = function ({ types: t }) {
  return {
    name: 'transform-import-meta-env',
    visitor: {
      MemberExpression(path) {
        const { object, property } = path.node;

        if (
          object.type === 'MemberExpression' &&
          object.object.type === 'MetaProperty' &&
          object.object.meta.name === 'import' &&
          object.object.property.name === 'meta' &&
          object.property.name === 'env' &&
          property.type === 'Identifier'
        ) {
          path.replaceWith(
            t.memberExpression(
              t.memberExpression(t.identifier('process'), t.identifier('env')),
              t.identifier(property.name)
            )
          );
        }

        if (
          object.type === 'MetaProperty' &&
          object.meta.name === 'import' &&
          object.property.name === 'meta' &&
          property.type === 'Identifier' &&
          property.name === 'env'
        ) {
          path.replaceWith(
            t.memberExpression(t.identifier('process'), t.identifier('env'))
          );
        }
      }
    }
  };
};
