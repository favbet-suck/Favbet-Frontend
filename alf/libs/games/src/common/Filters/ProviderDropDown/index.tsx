import { forwardRef } from 'react';
import { AText, NavigationDrawer } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { IProviderDropDownProps } from './types';

import styles from './index.module.css';

const Title = () => {
  const { t } = useI18n();
  return (
    <>
      <Icon
        size="m"
        color="txt_color_4"
        name="icons/general/state/settings-default"
        className={styles.icon}
      />
      <AText breed="BU" size="xl" color="txt_color_4">
        {t('casinoGames.provider.title')}
      </AText>
    </>
  );
};

export const ProviderDropDown = forwardRef<
  HTMLDivElement,
  IProviderDropDownProps
>(({ onToggle, children = null }, ref) => (
  <NavigationDrawer
    ref={ref}
    title={<Title />}
    onClose={onToggle}
    classNames={{
      wrapper: styles.drawerWrapper,
      title: styles.drawerTitle
    }}
    body={children}
  />
));
