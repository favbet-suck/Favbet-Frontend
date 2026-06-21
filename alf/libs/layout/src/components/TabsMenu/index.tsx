import {
  ComponentType,
  forwardRef,
  ReactElement,
  useCallback,
  useContext,
  useMemo,
  useState
} from 'react';
import { type TabItem, Tabs } from '@alf/uikit';
import { PageComponentsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedNavLink, useI18n, useLocation } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

type TabConfig = {
  components?: string[];
  defaultTabIndex?: number;
  privateTabs?: string[];
};

type PageComponent = {
  type: string;
};

type PageComponents = {
  [componentId: string]: PageComponent;
};

type ClassNames = {
  tabsClassName?: string;
  componentClassName?: string;
};

type TabsMenuProps = {
  config: TabConfig;
  pageComponents: PageComponents;
  classNames?: ClassNames;
};

export const TabsMenu = forwardRef<HTMLDivElement, TabsMenuProps>(
  ({ config, pageComponents, classNames = {} }, ref) => {
    const { t } = useI18n();
    const componentsMap: Record<
      string,
      ComponentType<{ id: string; setActiveTabIndex: (index: number) => void }>
    > = useContext(PageComponentsContext);

    const { isDesktop } = useDeviceStore();
    const { pathname } = useLocation();

    const {
      components: childComponents = [],
      defaultTabIndex = 0,
      privateTabs = []
    } = config;

    const userId = useUserStore('id');
    const [activeTabIndex, setActiveTabIndex] = useState(defaultTabIndex);

    const handleSetIndex = useCallback(
      (index: number) => {
        setActiveTabIndex(index);
      },
      [setActiveTabIndex]
    );

    const tabs = useMemo<TabItem[]>(
      () =>
        childComponents
          .filter(
            (componentId: string) =>
              !(privateTabs.includes(componentId) && !userId)
          )
          .map((componentId) => {
            const Content = componentsMap[pageComponents[componentId]?.type];

            return {
              label: t(`menu.navigation.${pageComponents[componentId]?.type}`),
              component: (
                <Content id={componentId} setActiveTabIndex={handleSetIndex} />
              ),
              onActive: handleSetIndex
            };
          }),
      [
        childComponents,
        privateTabs,
        userId,
        componentsMap,
        pageComponents,
        t,
        handleSetIndex
      ]
    );

    return (
      <Tabs
        list={tabs}
        activeTabIndex={activeTabIndex}
        isDesktop={isDesktop}
        ref={ref}
        LocalizedNavLink={
          LocalizedNavLink as (data: { to: string }) => ReactElement
        }
        pathname={pathname}
        classNames={{
          tabsClassName: `${styles.container}`,
          componentClassName: styles.overflow,
          ...classNames
        }}
      />
    );
  }
);
