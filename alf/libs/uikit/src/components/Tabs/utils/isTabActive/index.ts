export const isTabActive = (pathname: string, link?: string) => {
  if (!link) {
    return false;
  }

  const cleanPath = (path: string) => path.split('?')[0].replace(/\/+$/, '');

  const normalizedPath = cleanPath(pathname);
  const normalizedLink = cleanPath(link);

  return (
    normalizedPath === normalizedLink ||
    normalizedPath.startsWith(`${normalizedLink}/`)
  );
};
