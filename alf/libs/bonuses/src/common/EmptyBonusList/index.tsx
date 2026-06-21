import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const EmptyBonusList = ({
  title = '',
  className = '',
  isEmptyByFilter = false,
  onRefreshClick
}: {
  title: string;
  className?: string;
  isEmptyByFilter?: boolean;
  onRefreshClick?: () => void;
}) => {
  const { t } = useI18n();

  return (
    <Box
      direction="column"
      justify="center"
      align="center"
      className={`${styles.wrap} ${className}`}
      data-role="empty-bonus-list"
    >
      <Image
        name={`general/${isEmptyByFilter ? 'looking_for' : 'bonus'}`}
        className={styles.icon}
        alt={title}
        data-role="empty-bonus-image"
      />
      <AText
        breed="RU"
        size="m"
        color="po_txt_color_3"
        className={styles.text}
        data-role="empty-bonus-title"
      >
        {title}
      </AText>
      {onRefreshClick && (
        <Box top="l">
          <Button actionType="color1" intent="primary" onClick={onRefreshClick}>
            {t('web.personaloffice.bonuses.button.refresh')}
          </Button>
        </Box>
      )}
    </Box>
  );
};
