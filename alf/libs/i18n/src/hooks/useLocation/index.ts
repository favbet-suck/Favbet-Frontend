import { useLocation as useRouteHistory } from 'react-router';
import {
  getLangFromPathname,
  removeLangFromPathname
} from '@namespace/helpers';

const useLocation = () => {
  const { pathname, ...rest } = useRouteHistory();

  return {
    ...rest,
    pathname: removeLangFromPathname(pathname),
    langFromPath: getLangFromPathname(pathname)
  };
};

export default useLocation;
