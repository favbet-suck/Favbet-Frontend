import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { NormalizedCrmFreeSpinBonusType } from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';

import styles from '../../index.module.css';

type ProgressTitleType = {
  bonus: NormalizedCrmFreeSpinBonusType;
};

const ProgressTitle: FC<ProgressTitleType> = ({ bonus }) => {
  const { t } = useI18n();
  const { remainCount, freespinCount } = bonus;

  return (
    <>
      <Box>
        <AText
          breed="R"
          size="xs"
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
    </>
  );
};

export default ProgressTitle;
