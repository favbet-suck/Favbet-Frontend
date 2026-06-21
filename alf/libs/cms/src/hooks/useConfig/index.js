import { useContext } from 'react';
import { PageContext } from '../../store/page/context';
import { SiteSettingsContext } from '../../store/siteSettings/context';

export const useConfig = (id) => {
  const { page } = useContext(PageContext);
  const { components: pageComponents = {} } = page;
  const [{ components = {} }] = useContext(SiteSettingsContext);

  if (pageComponents[id]) {
    const { config = {} } = pageComponents[id];

    return {
      config,
      configComponents: pageComponents
    };
  }

  if (components[id]) {
    const { config = {} } = components[id];

    return {
      config,
      configComponents: components
    };
  }

  return {
    config: {},
    configComponents: {}
  };
};
