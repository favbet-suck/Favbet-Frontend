import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useAllJackpotsIds } from '../../../../../jackpotsStore';
import { JackpotItemInBanner } from './JackpotItemInBanner';

import styles from './index.module.css';

export const JackpotInBanner = () => {
  const ids = useAllJackpotsIds();

  const { t } = useI18n();

  return (
    <Box
      className={styles.wrapper}
      direction="column"
      align="center"
      data-role="jackpot-in-banner"
    >
      <AText
        breed="BU"
        align="center"
        color="accent_color_3"
        size="3xl"
        data-role="jackpot-in-banner-title"
      >
        {t('games.jackpot.houseJackpot')}
      </AText>
      <Box
        direction="column"
        className={styles.jackpotsItemsWrapper}
        data-role="jackpot-in-banner-items-wrapper"
      >
        {ids.map((jackpotType) => (
          <JackpotItemInBanner
            jackpotType={jackpotType}
            className={styles.jackpotItem}
            key={jackpotType}
          />
        ))}
      </Box>
    </Box>
  );
};
