export default (colorsJsonString: string): string => {
  try {
    return colorsJsonString
      .replace(/\:root\s/, '')
      .split(';')
      .map((color) => color.replace(/\{|\}|\,|\s|\n|\t|\r/g, '').split(':'))
      .map((colorArr) => [colorArr[0].split('/').at(-1) || '', colorArr[1]])
      .sort((a, b) => {
        if (a[0] < b[0]) {
          return -1;
        }
        if (a[0] > b[0]) {
          return 1;
        }
        return 0;
      })
      .reduce((acc, [name, value]) => {
        if (!name) {
          return acc;
        }
        acc += `--${name}: ${value};\n\t`; // eslint-disable-line
        return acc;
      }, ``);
  } catch (e) {
    console.warn('Parse Colors Error', e);
  }
  return '';
};
