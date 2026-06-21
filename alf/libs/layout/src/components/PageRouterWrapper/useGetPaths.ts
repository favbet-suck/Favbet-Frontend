import { useOtherSettings } from '@namespace/cms';
import { getRootPath } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';

const useGetPaths = (overridePath?: string): string[] => {
  const { pathname } = useLocation();
  const pagePath = overridePath || pathname;
  const rootPath = getRootPath(pagePath);
  const { pathsAliases = {} } = useOtherSettings();

  const finalPathname = pathsAliases[rootPath] || pagePath;
  const finalRootPath = pathsAliases[rootPath] || rootPath;

  return [finalPathname, finalRootPath];
};

export default useGetPaths;
