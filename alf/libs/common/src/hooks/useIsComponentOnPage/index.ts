import { useContext } from 'react';
import { isEmpty } from 'lodash-es';
import { PageContext } from '@namespace/cms';

interface PageComponent {
  type?: string;
  [key: string]: unknown;
}

interface Page {
  components?: Record<string, PageComponent>;
}

interface PageContextType {
  page?: Page;
}

export const useIsComponentOnPage = (component: string = ''): boolean => {
  const context = useContext<PageContextType | null>(PageContext);

  if (context) {
    const { page } = context;
    const { components = {} } = page ?? {};

    return !isEmpty(
      Object.values(components).filter((item) => item?.type === component)
    );
  }
  return false;
};
