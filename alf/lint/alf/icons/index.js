import { curry } from 'ramda';

const findAttribute = curry((name, attributes) => {
  for (const attr of attributes) {
    if (attr.name.name === name) {
      return attr;
    }
  }

  return null;
});

const findSrc = findAttribute('name');
const findName = findAttribute('name');

export default {
  meta: {
    type: 'problem',
    hasSuggestions: true,
    fixable: 'code'
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const { name } = node;

        if (name.name === 'Image') {
          processImage(node, context);
        } else if (name.name === 'Icon') {
          processIcon(node, context);
        }
      }
    };
  }
};

function processImage(node, context) {
  const { attributes } = node;
  const srcAttr = findSrc(attributes);

  if (!srcAttr) {
    return;
  }

  const { value } = srcAttr.value;

  if (srcAttr.value.type !== 'Literal') {
    return;
  }
  if (!value.includes('.')) {
    return;
  }

  context.report({
    node,
    message: `Do not use file extension in '<Image name="${value}"'>`,

    fix(fixer) {
      return [
        fixer.replaceText(srcAttr.value, `"${value.replace(/\..*$/, '')}"`)
      ];
    }
  });
}
function processIcon(node, context) {
  const { attributes } = node;
  const srcAttr = findName(attributes);

  if (!srcAttr) {
    return;
  }

  const { value } = srcAttr.value;

  if (srcAttr.value.type !== 'Literal') {
    return;
  }
  if (!value.includes('.')) {
    return;
  }

  context.report({
    node,
    message: `Do not use file extension in '<Icon name="${value}"'>`,

    fix(fixer) {
      return [
        fixer.replaceText(srcAttr.value, `"${value.replace(/\..*$/, '')}"`)
      ];
    }
  });
}
