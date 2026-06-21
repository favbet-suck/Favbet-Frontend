import { Tabs } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type LoginTypeRadioProps = {
  type: string;
  onChange: (type: string) => () => void;
};

export const LoginTypeRadio = ({ type, onChange }: LoginTypeRadioProps) => {
  const { t } = useI18n();

  const tabs = [
    {
      key: 'phone',
      label: t('web.login.phone.subtitle'),
      onActive: onChange('phone')
    },
    {
      key: 'email',
      label: t('web.login.email.subtitle'),
      onActive: onChange('email')
    }
  ];

  const activeTabIndex = tabs.findIndex((tab) => tab.key === type);

  return (
    <Tabs
      classNames={{
        tabsClassName: styles.tabsClassName,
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
