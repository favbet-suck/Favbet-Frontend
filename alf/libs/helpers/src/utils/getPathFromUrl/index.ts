export const getPathFromUrl = (url: string) => {
  const urlObject = new URL(url);

  return urlObject.pathname;
};
