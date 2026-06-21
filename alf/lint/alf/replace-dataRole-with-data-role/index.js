import { curry } from 'ramda';

const findAttribute = curry((name, attributes) => {
  for (const attr of attributes) {
    if (attr.name?.name === name) {
      return attr;
    }
  }

  return null;
});

const findKebabCaseDataRole = findAttribute('data-role');
const findCamelCaseDataRole = findAttribute('dataRole');

export default {
  meta: {
    type: 'problem',
    hasSuggestions: true,
    fixable: 'code'
  },
  create(context) {
    return {
      VariableDeclarator(node) {
        const { init, id } = node;
        if (init?.type === 'ArrowFunctionExpression') {
          // const Component = ({ dataRole }) => null;
          //                    ~~~~~~~~~~~~
          processProps(node, context);
        }
        if (id?.type === 'ObjectPattern') {
          // const { dataRole } = someProps;
          //       ~~~~~~~~~~~~
          processObjectPattern(id, context);
        }
      },
      ObjectExpression(node) {
        // const someProp = { dataRole: 'example' }
        //                  ~~~~~~~~~~~~~~~~~~~~~~~
        processObjectExpression(node, context);
      },
      ArrowFunctionExpression(node) {
        // items.map(({ dataRole }) => {...});
        //            ~~~~~~~~~~~~
        processParams(node.params, context);
      },
      MemberExpression(node) {
        // '<Box data-role={`option-${kebabCase(String(option.dataRole))}`}/>'
        //                                             ~~~~~~~~~~~~~~~
        processMemberExpression(node, context);
      },
      JSXOpeningElement(node) {
        const { name } = node;
        if (name.type === 'JSXIdentifier') {
          // <Component dataRole='test' />
          //            ~~~~~~~~~~~~~~
          processComponent(node, context);
        }
      },
      TSTypeLiteral(node) {
        // type Props = { dataRole?: string }
        //              ~~~~~~~~~~~~~~~~~~~~~
        processTypes(node.members, context);
      },
      TSInterfaceBody(node) {
        // interface Props { dataRole?: string }
        //                 ~~~~~~~~~~~~~~~~~~~~~
        processTypes(node.body, context);
      }
    };
  }
};

function processTypes(members = [], context) {
  if (!Array.isArray(members)) {
    return;
  }

  for (const m of members) {
    if (m?.type === 'TSPropertySignature') {
      const { key } = m;
      if (!key || !isDataRoleKey(key) || isAlreadyKebabKey(key)) {
        continue;
      }

      context.report({
        node: key,
        message:
          "Use 'data-role' instead of 'dataRole' in TypeScript type/interface members.",
        fix(fixer) {
          return fixer.replaceText(key, `'data-role'`);
        }
      });
    }
  }
}

function isDataRoleKey(key) {
  if (!key) {
    return false;
  }
  if (key.type === 'Identifier') {
    return key.name === 'dataRole';
  }
  if (key.type === 'Literal') {
    return key.value === 'dataRole';
  }
  return false;
}

function isAlreadyKebabKey(key) {
  if (!key) {
    return false;
  }
  if (key.type === 'Literal') {
    return key.value === 'data-role';
  }
  return false;
}

function processProps(node, context) {
  const { init } = node;
  const firstParam = init.params?.[0];

  if (!firstParam || firstParam.type !== 'ObjectPattern') {
    return;
  }
  processObjectPattern(firstParam, context);
}

function processParams(params = [], context) {
  const firstParam = params[0];
  if (!firstParam || firstParam.type !== 'ObjectPattern') {
    return;
  }

  processObjectPattern(firstParam, context);
}

function processObjectExpression(node, context) {
  const sourceCode = context.getSourceCode();

  for (const prop of node.properties) {
    if (prop.type === 'SpreadElement') {
      continue;
    }
    if (prop.type !== 'Property') {
      continue;
    }
    if (prop.computed) {
      continue;
    }

    if (prop.key.type === 'Identifier' && prop.key.name === 'dataRole') {
      context.report({
        node: prop.key,
        message:
          "Use 'data-role' instead of 'dataRole' in object property name",
        fix(fixer) {
          const valueText = prop.shorthand
            ? prop.key.name
            : sourceCode.getText(prop.value);

          return fixer.replaceText(prop, `['data-role']: ${valueText}`);
        }
      });
    }
  }
}

function processObjectPattern(pattern, context) {
  for (const prop of pattern.properties) {
    if (prop?.type === 'SpreadElement') {
      continue;
    }

    // { dataRole }
    if (
      prop?.key?.type === 'Identifier' &&
      prop.key.name === 'dataRole' &&
      prop?.value?.type === 'Identifier' &&
      prop.value.name === 'dataRole'
    ) {
      context.report({
        node: prop.key,
        message: "Use 'data-role' instead of 'dataRole' in component props",
        fix(fixer) {
          return fixer.replaceText(prop, `['data-role']: ${prop.value.name}`);
        }
      });
      continue;
    }

    // { dataRole = '...' }
    if (
      prop?.value?.type === 'AssignmentPattern' &&
      prop?.key?.name === 'dataRole' &&
      prop.value.right
    ) {
      const src = context.getSourceCode().getText(prop.value.right);
      context.report({
        node: prop.key,
        message: "Use 'data-role' instead of 'dataRole' in component props",
        fix(fixer) {
          // requested style: ['data-role']: dataRole = "alert-notification"
          return fixer.replaceText(
            prop,
            `['data-role']: ${prop.key.name} = ${src}`
          );
        }
      });
      continue;
    }

    // { dataRole: local } (rename)
    if (
      prop?.key?.type === 'Identifier' &&
      prop.key.name === 'dataRole' &&
      prop?.value?.type === 'Identifier'
    ) {
      context.report({
        node: prop.key,
        message: "Use 'data-role' instead of 'dataRole' in component props",
        fix(fixer) {
          // requested style: ['data-role']: local
          return fixer.replaceText(prop, `['data-role']: ${prop.value.name}`);
        }
      });
      continue;
    }
  }
}

function processMemberExpression(node, context) {
  const { object, property, computed } = node;

  // option['data-role'] — already correct, skip
  if (computed) {
    return;
  }

  // property must be .dataRole
  if (
    !property ||
    property.type !== 'Identifier' ||
    property.name !== 'dataRole'
  ) {
    return;
  }

  const sourceCode = context.getSourceCode();
  const objectText = sourceCode.getText(object);

  context.report({
    node: property,
    message: "Use ['data-role'] instead of .dataRole in member expressions",
    fix(fixer) {
      // option.dataRole  ->  option['data-role']
      return fixer.replaceText(node, `${objectText}['data-role']`);
    }
  });
}

function processComponent(node, context) {
  const { attributes } = node;
  const kebabCaseAttr = findKebabCaseDataRole(attributes);

  if (kebabCaseAttr) {
    return;
  }

  const camelCaseAttr = findCamelCaseDataRole(attributes);

  if (!camelCaseAttr) {
    return;
  }

  if (camelCaseAttr.name.type !== 'JSXIdentifier') {
    return;
  }

  context.report({
    node,
    message: `Use 'data-role' instead of 'dataRole' attribute in <Component data-role=... /> => <Component dataRole=... />`,

    fix(fixer) {
      return fixer.replaceText(camelCaseAttr.name, `data-role`);
    }
  });
}
