export const getPageComponentTypes = (config) => {
  const existedPageComponents = config.layout?.columns.reduce(
    (memo, column) => memo.concat(column),
    []
  );

  return Object.entries(config.components || {})
    .filter(([pageComponent]) => existedPageComponents.includes(pageComponent))
    .reduce((memo, [, { type }]) => [...memo, type], []);
};
