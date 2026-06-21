import { useMemo } from 'react';
import { Tabs } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { AUTH_METHODS } from '../../constants/auth';

import styles from './index.module.css';

export const AuthMethodTabs = ({
  tabIndex,
  multiComponentsMap,
  handleTabIndexChange,
  ...props
}) => {
  const { t } = useI18n();

  const tabs = useMemo(() => {
    const entries = Object.entries(AUTH_METHODS);

    return entries.map(([key]) => {
      const Component = multiComponentsMap?.[key] || null;

      return {
        key: `${key}-tab`,
        label: t(`web.registration.${key}.subtitle`),
        onActive: handleTabIndexChange,
        ...(Component && { component: <Component {...props} /> })
      };
    });
  }, [multiComponentsMap, handleTabIndexChange, props, t]);

  return (
    <Tabs
      classNames={{
        tabsClassName: styles.tabs,
        tabClassName: styles.tab,
        tabLinkClassName: styles.tabLink,
        tabActiveClassName: styles.tabActive,
        componentClassName: styles.component
      }}
      list={tabs}
      initialTabIndex={tabIndex}
      activeTabIndex={tabIndex}
    />
  );
};
