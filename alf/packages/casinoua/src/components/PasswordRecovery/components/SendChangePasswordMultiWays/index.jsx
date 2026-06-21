import { useCallback, useEffect, useState } from 'react';
import { Tabs } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { Step1 as RecoveryByPhoneStep1 } from '../RecoveryByPhone/Step1';
import RecoveryByEmailStep1 from '../SendChangePasswordLink';

import styles from './index.module.css';

const DEFAULT_TAB_INDEX = 0;
const EMAIL_STEPPER_NAME = 'emailSteps';
const PHONE_STEPPER_NAME = 'phoneSteps';
const tabIndexToStepperMap = [PHONE_STEPPER_NAME, EMAIL_STEPPER_NAME];

export const SendChangePasswordMultiWays = ({ onTabChange, ...props }) => {
  const { push } = useHistory();
  const { forgotPassword } = useGeneralRoutes();

  const [initialTabIndex, seTinitialTabIndex] = useState(DEFAULT_TAB_INDEX);
  const { tab: tabIndex = '0' } = useSearchParams();

  useEffect(() => {
    const newInitialTabIndex = +tabIndex;
    const newStepperId = tabIndexToStepperMap[newInitialTabIndex];

    onTabChange(newStepperId);

    seTinitialTabIndex(newInitialTabIndex);
  }, [onTabChange, tabIndex]);

  const handleTabChange = useCallback(
    (index) => {
      push(`${forgotPassword}?tab=${index}`);
    },
    [forgotPassword, push]
  );

  const { t } = useI18n();

  const tabs = [
    {
      key: 'phone-tab',
      label: t('web.forgotpassword.phone.title'),
      component: <RecoveryByPhoneStep1 {...props} />,
      onActive: handleTabChange
    },
    {
      key: 'email-tab',
      label: t('personalOffice.profile.data.email'),
      component: <RecoveryByEmailStep1 {...props} />,
      onActive: handleTabChange
    }
  ];

  return (
    <Tabs
      classNames={{
        tabsClassName: styles.tabsClassName,
        tabClassName: styles.tab,
        componentClassName: styles.tabContent,
        tabActiveClassName: styles.activeTab
      }}
      list={tabs}
      initialTabIndex={initialTabIndex}
      activeTabIndex={initialTabIndex}
    />
  );
};
