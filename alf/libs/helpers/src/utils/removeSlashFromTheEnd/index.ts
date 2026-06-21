export const removeSlashFromTheEnd = (path: string): string => {
  if (path === '/') {
    return path;
  }
  return path.replace(/\/+$/g, '');
};
