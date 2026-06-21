import { useEffect, useState } from 'react';
import { Tabs } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { PageTitle } from '../PageTitle';
import { RegisterForm } from '../RegisterForm';

import styles from './index.module.css';

const DEFAULT_TAB_INDEX = 1;
const DefaultRegistrationType = {
  email: 0,
  phone: 1
};

export const PhoneAndEmailRegistration = ({ classNames = {}, ...props }) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { registration } = useOtherSettings();
  const { defaultRegistrationType, isShowTabs = true } = registration;

  const { register } = useGeneralRoutes();
  const { from: locationFrom, tab } = useSearchParams();
  const initialTabIndex =
    DefaultRegistrationType[defaultRegistrationType] ?? DEFAULT_TAB_INDEX;
  const [tabIndex, setTabIndex] = useState(initialTabIndex);
  const [showExistingForm, setShowExistingForm] = useState(false);
  const [showExistingFormEmail, setShowExistingFormEmail] = useState(false);

  useEffect(() => {
    const newInitialTabIndex = Number(tab);

    if (!Number.isNaN(newInitialTabIndex)) {
      setTabIndex(newInitialTabIndex);
    }
  }, [tab]);

  const handleTabChange = (index) => {
    setShowExistingForm(false);
    setShowExistingFormEmail(false);
    push(`${register}?from=${locationFrom}&tab=${index}`);
  };
  const tabs = [
    {
      key: 'email-tab',
      label: t('web.registration.email.subtitle'),
      onActive: handleTabChange
    },
    {
      key: 'phone-tab',
      label: t('web.registration.phone.subtitle'),
      onActive: handleTabChange
    }
  ];

  return (
    <>
      <PageTitle title="web.registration.title" />
      {isShowTabs && (
        <Tabs
          classNames={{
            tabsClassName: styles.wrapper,
            tabClassName: styles.tab,
            componentClassName: styles.tabContent,
            tabActiveClassName: styles.activeTab
          }}
          list={tabs}
          initialTabIndex={tabIndex}
          activeTabIndex={tabIndex}
        />
      )}
      <RegisterForm
        tabIndex={tabIndex}
        classNames={classNames}
        {...props}
        showExistingForm={showExistingForm}
        setShowExistingForm={setShowExistingForm}
        showExistingFormEmail={showExistingFormEmail}
        setShowExistingFormEmail={setShowExistingFormEmail}
      />
    </>
  );
};
