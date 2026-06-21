import { curry } from 'ramda';

const findAttribute = curry((name, attributes) => {
  for (const attr of attributes) {
    if (attr.name.name === name) {
      return attr;
    }
  }

  return null;
});

const findSrc = findAttribute('src');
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
        }
      }
    };
  }
};

function processImage(node, context) {
  const { attributes } = node;
  const nameAttr = findName(attributes);

  if (nameAttr) {
    return;
  }

  const srcAttr = findSrc(attributes);

  if (!srcAttr) {
    return;
  }

  if (srcAttr.name.type !== 'JSXIdentifier') {
    return;
  }

  context.report({
    node,
    message: `Use 'name' instead of 'src' attribute in <Image src=... /> => <Image name=... />`,

    fix(fixer) {
      return [fixer.replaceText(srcAttr.name, `name`)];
    }
  });
}
