import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type HeaderProps = {
  isStrictMode: boolean;
  onCloseModal: () => void;
};

export const Header: FC<HeaderProps> = ({ isStrictMode, onCloseModal }) => {
  const { t } = useI18n();

  return (
    <Box
      className={styles.headerWrapper}
      justify="between"
      align="center"
      data-testid="cookie-header"
    >
      <AText
        color="po_txt_color_2"
        breed="B"
        size="l"
        data-testid="header-title"
        data-role="cookies-modal-header-title"
      >
        {t('cookieManagement.header.title')}
      </AText>
      {!isStrictMode && (
        <Icon
          className={styles.closeIcon}
          size="s"
          name="icons/general/action/close"
          color="txt_color_4"
          onClick={onCloseModal}
          data-testid="close-button"
          data-role="cookies-modal-close-button"
        />
      )}
    </Box>
  );
};
