import clsx from 'clsx';
import { Tabs } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type RegistrationTypeRadioProps = {
  type: string;
  onChange: (type: string) => () => void;
  tabsClassName?: string;
};

export const RegistrationTypeRadio = ({
  type,
  onChange,
  tabsClassName: tabsClassNameProp
}: RegistrationTypeRadioProps) => {
  const { t } = useI18n();

  const tabs = [
    {
      key: 'email',
      label: t('web.registration.email.subtitle'),
      onActive: onChange('email')
    },
    {
      key: 'phone',
      label: t('web.registration.phone.subtitle'),
      onActive: onChange('phone')
    }
  ];

  const activeTabIndex = tabs.findIndex((tab) => tab.key === type);

  return (
    <Tabs
      classNames={{
        tabsClassName: clsx([styles.tabsClassName, tabsClassNameProp]),
        tabClassName: styles.tab,
        componentClassName: styles.tabContent,
        tabActiveClassName: styles.activeTab
      }}
      list={tabs}
      initialTabIndex={activeTabIndex}
      activeTabIndex={activeTabIndex}
    />
  );
};
