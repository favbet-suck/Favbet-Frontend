import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

type PromotionsBackProps = {
  title?: string;
  className?: string;
  onClick?: () => void;
};

export const PromotionsBack = ({
  title,
  className,
  onClick
}: PromotionsBackProps) => {
  const { t } = useI18n();

  const { goBack, push } = useHistory();

  const { home } = useGeneralRoutes();

  const handleClick = useCallback(() => {
    if (!window.history.state) {
      return push(home);
    }

    return goBack();
  }, [goBack, home, push]);

  return (
    <Box
      align="center"
      className={clsx([styles.header, className])}
      data-role="promos-go-back-button"
    >
      <Box onClick={onClick || handleClick} align="center">
        <Box className={styles.backIconWrapper}>
          <Icon
            name="icons/general/nav/left"
            color="txt_color_1"
            size="l"
            className={styles.backIcon}
          />
        </Box>
        <AText breed="B" size="xl" color="txt_color_1">
          {title ? t(title) : t('web.promotions.lobby.title')}
        </AText>
      </Box>
    </Box>
  );
};
