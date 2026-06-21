import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useDepositBonusConfigByGeo } from '../../../../../../../hooks/useDepositBonusConfigByGeo';
import casinoBonus from './bonusImages/casinoBonus.png';

import styles from './index.module.css';

export const BonusCard = () => {
  const depositBonusConfig = useDepositBonusConfigByGeo();
  const { t } = useI18n();

  return (
    <Box className={styles.bonusCard}>
      <img className={styles.bonusCardImage} src={casinoBonus} alt="" />
      <Box className={styles.bonusCardRightSection}>
        <Box className={styles.bonusCardRightSectionTopRow}>
          <AText className={styles.casinoBadge} color="body_color_1" breed="BU">
            {t('web.preventLeaveModal.bonusTypeBadge')}
          </AText>
          <AText color="input_help_txt" breed="B">
            {t('web.preventLeaveModal.bonusName')}
          </AText>
        </Box>
        <Box>
          <AText
            color="input_txt"
            breed="BU"
          >{`${t('web.preventLeaveModal.bonusDetails.1')} ${depositBonusConfig.amount} ${depositBonusConfig.currency} ${t('web.preventLeaveModal.bonusDetails.2')}`}</AText>
        </Box>
      </Box>
    </Box>
  );
};
