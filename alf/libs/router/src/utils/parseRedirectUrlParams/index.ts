export const parseRedirectUrlParams = (
  redirectUrl?: string
): Record<string, string> => {
  if (!redirectUrl) {
    return {};
  }

  const [, queryString] = redirectUrl.split('?');
  if (!queryString) {
    return {};
  }

  const params = new URLSearchParams(queryString);
  const result: Record<string, string> = {};

  params.forEach((value, key) => {
    result[key] = value;
  });

  return result;
};
