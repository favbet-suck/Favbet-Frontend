import {
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';
import { Tabs } from '@alf/uikit';
import { COMPONENTS_TYPES, PageComponentsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { SCROLLABLE_COLUMN } from '@namespace/layout/src/constants';
import { useUserStore } from '@namespace/user/src/store';
import {
  betslipActions,
  useBetslipStore,
  useNonBonusBetsCount
} from '../../store';
import { BetSlipTab } from './components/BetSlipTab';

import styles from './index.module.css';

const { SET_FAST_BET } = betslipActions;

export const BetSlipTabs = forwardRef(({ config, classNames = {} }, ref) => {
  const { t } = useI18n();

  const componentsMap = useContext(PageComponentsContext);
  const { isDesktop } = useDeviceStore();

  const {
    components: childComponents = [],
    defaultTabIndex = 0,
    privateTabs = [],
    footerComponents = []
  } = config;

  const { outcomeClickCounter, isSettingsOpen } = useBetslipStore([
    'outcomeClickCounter',
    'isSettingsOpen'
  ]);
  const userId = useUserStore('id');
  const [activeTabIndex, setActiveTabIndex] = useState(defaultTabIndex);

  const handleSetIndex = useCallback(
    (index) => {
      setActiveTabIndex(index);
      SET_FAST_BET(false);
    },
    [setActiveTabIndex]
  );

  const [betSlipTabIndex] = useState(
    childComponents.findIndex(
      (component) => component.type === COMPONENTS_TYPES.BET_SLIP
    )
  );

  const betsCounter = useNonBonusBetsCount();

  const tabs = useMemo(
    () =>
      childComponents
        .filter(
          (component) =>
            !(privateTabs.includes(component?.type) && !userId) &&
            !(
              !isDesktop &&
              component?.type === COMPONENTS_TYPES.MULTIPLE_OF_THE_DAY
            )
        )
        .map((component, index) => {
          const Content = componentsMap[component?.type];

          return {
            label: t(`menu.navigation.${component?.type}`),
            type: component?.type,
            isBetslip: component?.type === 'betslip',
            component: (
              <>
                <Content
                  id={component.type}
                  config={component.config}
                  setActiveTabIndex={handleSetIndex}
                  isBetslip={true}
                />
                {isDesktop &&
                  footerComponents.map((footerComponent) => {
                    const Component = componentsMap[footerComponent?.type];

                    return (
                      Component && (
                        <Component
                          key={`${footerComponent?.type}-${JSON.stringify(
                            footerComponent?.config
                          )}`}
                          config={footerComponent?.config}
                        />
                      )
                    );
                  })}
              </>
            ),
            onActive: handleSetIndex,
            counter: index === betSlipTabIndex ? String(betsCounter) : ''
          };
        }),
    [
      childComponents,
      privateTabs,
      userId,
      isDesktop,
      componentsMap,
      t,
      handleSetIndex,
      footerComponents,
      betSlipTabIndex,
      betsCounter
    ]
  );

  useEffect(() => {
    if (outcomeClickCounter && betSlipTabIndex !== -1) {
      setActiveTabIndex(betSlipTabIndex);
    }
  }, [outcomeClickCounter, betSlipTabIndex]);

  return (
    <Tabs
      list={tabs}
      activeTabIndex={activeTabIndex}
      isDesktop={isDesktop}
      ref={ref}
      classNames={{
        tabsClassName: `${styles.container}`,
        componentClassName:
          !isSettingsOpen && `${styles.overflow} ${SCROLLABLE_COLUMN}`,
        ...classNames
      }}
      ListComponent={BetSlipTab}
    />
  );
});

BetSlipTabs.displayName = 'BetSlipTabs';
