import { forwardRef } from 'react';
import { AText, NavigationDrawer } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type CollectionsProvidersDropDownProps = {
  onClose: () => void;
  children?: React.ReactNode;
};

export const CollectionsProvidersDropDown = forwardRef<
  HTMLDivElement,
  CollectionsProvidersDropDownProps
>(({ onClose, children = null }, ref) => {
  const { t } = useI18n();

  return (
    <NavigationDrawer
      ref={ref}
      title={
        <AText breed="B" size="xl" color="txt_color_1">
          {t('casinogames.collections.search.title')}
        </AText>
      }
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
  );
});
