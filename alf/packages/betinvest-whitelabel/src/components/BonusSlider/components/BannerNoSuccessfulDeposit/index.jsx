import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const BannerNoSuccessfulDeposit = () => {
  const { t } = useI18n();
  return (
    <Box className={styles.wrapper} padding="m" top="s">
      <AText
        breed="B"
        size="l"
        color="po_txt_color_1"
        className={styles.textWrapper}
      >
        {t(
          'web.personalOffice.deposit.bannerBonus.part1',
          'Choose The Best PWB Bonus and receive'
        )}
        <AText
          breed="BU"
          size="l"
          color="accent_color_2"
          className={styles.fsText}
        >
          {t('web.personalOffice.deposit.bannerBonus.part2', '20 FS')}
        </AText>
        {t('web.personalOffice.deposit.bannerBonus.part3', 'in 24 hours')}
      </AText>
    </Box>
  );
};
