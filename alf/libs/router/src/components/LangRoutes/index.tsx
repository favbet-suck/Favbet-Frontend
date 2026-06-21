import type { ReactNode } from 'react';
import { type PathRouteProps, Route, Routes } from 'react-router';
import { useGetActualPrefixForPath } from '@namespace/i18n/src/hooks/useGetActualPrefixForPath';

type LangRoutesProps = {
  path: string;
  children?: ReactNode;
} & Omit<PathRouteProps, 'path' | 'children'>;

export const LangRoutes = ({ path, children, ...rest }: LangRoutesProps) => {
  const getActualPrefixForPath = useGetActualPrefixForPath();
  return (
    <Routes>
      <Route path={`${getActualPrefixForPath('/:lang')}${path}`} {...rest}>
        {children}
      </Route>
    </Routes>
  );
};
