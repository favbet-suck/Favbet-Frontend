export const clearSearchParams = () => {
  const { origin, pathname, search } = window.location;

  if (!search) {
    return;
  }

  const newUrl = `${origin}${pathname}`;

  window.history.replaceState({}, '', newUrl);
};
