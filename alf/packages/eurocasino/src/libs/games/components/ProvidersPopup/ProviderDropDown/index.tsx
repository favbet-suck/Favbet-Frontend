import { forwardRef } from 'react';
import { AText, NavigationDrawer } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const Title = () => {
  const { t } = useI18n();
  return (
    <>
      <AText breed="B" size="xl" color="txt_color_1">
        {t('casinoGames.providerPopup.title')}
      </AText>
    </>
  );
};

type ProviderDropDownProps = {
  onClose: () => void;
  children?: React.ReactNode;
};

export const ProviderDropDown = forwardRef<
  HTMLDivElement,
  ProviderDropDownProps
>(({ onClose, children = null }, ref) => (
  <NavigationDrawer
    ref={ref}
    title={<Title />}
    onClose={onClose}
    classNames={{
      wrapper: styles.drawerWrapper,
      title: styles.drawerTitle,
      close: styles.close
    }}
    body={children}
    icon={
      <Icon name="icons/general/action/close" size="l" color="txt_color_1" />
    }
  />
));
