import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { NormalizedCrmFreeSpinBonusType } from '../../../../types';

import styles from '../../index.module.css';

export const ProgressTitle = ({
  bonus
}: {
  bonus: NormalizedCrmFreeSpinBonusType;
}) => {
  const { t } = useI18n();
  const { remainCount, freespinCount } = bonus;

  return (
    <>
      <Box data-role="progress-title">
        <AText
          breed="R"
          size="s"
          color="po_txt_color_3"
          className={styles.progressTitle}
          data-role="progress-title-label"
        >
          {t('web.personaloffice.bonuses.remaining.bonus')}
        </AText>
        <AText
          breed="B"
          size="s"
          color="po_txt_color_1"
          data-role="progress-title-count-value"
        >
          {t('account.bonusCard.freespins.countValue', [
            remainCount,
            freespinCount
          ])}
        </AText>
      </Box>
    </>
  );
};

export default ProgressTitle;
