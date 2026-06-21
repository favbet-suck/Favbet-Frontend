import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const ProgressTitle = ({ bonus, isBonusDetails }) => {
  const { t } = useI18n();
  const { remainCount, freespinCount } = bonus;

  const valuePercent = ((remainCount / freespinCount) * 100).toFixed(2);

  return (
    <Box justify="between" className={styles.wrapper}>
      <Box align="center">
        <AText
          breed="R"
          size={isBonusDetails ? 's' : 'xs'}
          color="po_txt_color_3"
          className={styles.progressTitle}
        >
          {t('web.personaloffice.bonuses.remaining.bonus')}
        </AText>
        <AText breed="B" size="xs" color="po_txt_color_1">
          {t('account.bonusCard.freespins.countValue', [
            remainCount,
            freespinCount
          ])}
        </AText>
      </Box>
      <AText breed="B" size="xs" color="po_txt_color_1">
        {`${valuePercent}%`}
      </AText>
    </Box>
  );
};
