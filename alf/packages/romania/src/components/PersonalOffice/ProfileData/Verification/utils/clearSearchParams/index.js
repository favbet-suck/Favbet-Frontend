export const clearSearchParams = () => {
  const { location, history } = window;
  const newurl = `${location.origin}${location.pathname}`;

  history.pushState({ path: newurl }, '', newurl);
};
