import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type MenuItemProps = {
  collapsed: boolean;
  onClickWheel?: () => void;
};

export const MenuItem = ({
  collapsed = false,
  onClickWheel = () => {}
}: MenuItemProps) => {
  const { t } = useI18n();

  const onClick = () => {
    logAction(LOG_ACTIONS.WHEEL_OF_FORTUNE_CLICK);
    onClickWheel();
  };

  return (
    <Box
      align="center"
      className={clsx(styles.container, {
        [styles.isOpen]: !collapsed
      })}
      onClick={onClick}
    >
      <img
        src="/images/fortuneWheel/menu-item-image.svg"
        alt=""
        className={styles.icon}
      />
      <AText className={styles.text}>{t('web.wheel.menu.title')}</AText>
    </Box>
  );
};
