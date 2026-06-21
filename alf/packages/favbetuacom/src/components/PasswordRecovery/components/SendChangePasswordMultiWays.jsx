import { useCallback, useEffect, useState } from 'react';
import { AlertNotification, Tabs } from '@alf/uikit';
import { SendCodeToEmail as RecoveryByEmailStep1 } from '@namespace/auth';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { Step1 as RecoveryByPhoneStep1 } from './RecoveryByPhone/Step1';

import styles from './index.module.css';

const DEFAULT_TAB_INDEX = 0;
const EMAIL_STEPPER_NAME = 'emailSteps';
const PHONE_STEPPER_NAME = 'phoneSteps';
const tabIndexToStepperMap = [EMAIL_STEPPER_NAME, PHONE_STEPPER_NAME];

export const SendChangePasswordMultiWays = ({ onTabChange, ...props }) => {
  const { push } = useHistory();
  const { forgotPassword } = useGeneralRoutes();
  const { recovery = {} } = useOtherSettings();
  const { defaultRecoveryType = DEFAULT_TAB_INDEX, isFullTabs = true } =
    recovery;

  const [initialTabIndex, seTinitialTabIndex] = useState(defaultRecoveryType);
  const [showAlert, setShowAlert] = useState(false);
  const { tab: tabIndex = defaultRecoveryType, isError } = useSearchParams();

  useEffect(() => {
    const newInitialTabIndex = +tabIndex;

    const newStepperId = tabIndexToStepperMap[newInitialTabIndex];
    onTabChange(newStepperId);

    seTinitialTabIndex(newInitialTabIndex);
  }, [onTabChange, tabIndex]);

  useEffect(() => {
    if (isError) {
      setShowAlert(true);
      const timer = setTimeout(() => {
        setShowAlert(false);
      }, 5000);

      return () => clearTimeout(timer);
    }

    return undefined;
  }, [isError]);

  const handleTabChange = useCallback(
    (index) => {
      push(`${forgotPassword}?tab=${index}`);
    },
    [forgotPassword, push]
  );

  const { t } = useI18n();

  const tabs = [
    {
      key: 'email-tab',
      label: t('personalOffice.profile.data.email'),
      component: <RecoveryByEmailStep1 {...props} />,
      onActive: handleTabChange
    }
  ];

  if (isFullTabs) {
    tabs.push({
      key: 'phone-tab',
      label: t('web.forgotpassword.phone.title'),
      component: <RecoveryByPhoneStep1 {...props} />,
      onActive: handleTabChange
    });
  }

  const errorMessage = {
    0: t('web.forgotpassword.email.toast.emailexists'),
    1: t('web.forgotpassword.phone.toast.numberexists')
  };

  return (
    <>
      {showAlert && (
        <AlertNotification
          type="error"
          classNames={{
            messageClassName: styles.floatingRight,
            textClassName: styles.content,
            typeIcon: styles.icon
          }}
          iconSize="s"
          crossIconSize="xs"
          closeIconColor="btn_close_light_color"
          message={errorMessage[tabIndex]}
          onClose={() => {
            setShowAlert(false);
          }}
        />
      )}
      <Tabs
        classNames={{
          tabsClassName: styles.wrapper,
          tabClassName: styles.tab,
          componentClassName: styles.tabContent,
          tabActiveClassName: styles.activeTab
        }}
        list={tabs}
        isShowTabs={isFullTabs}
        initialTabIndex={initialTabIndex}
        activeTabIndex={initialTabIndex}
      />
    </>
  );
};
