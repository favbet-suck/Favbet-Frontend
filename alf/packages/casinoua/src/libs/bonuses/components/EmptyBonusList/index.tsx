import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { HistoryButton } from '../HistoryButton';

import styles from './index.module.css';

export const EmptyBonusList = ({ isHistory = false }) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { promotions } = useGeneralRoutes();

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.bg} />
      <Image
        className={styles.image}
        data-role="bonuses-v2-bonus-hunter-image"
        name="general/bonus"
      />
      <Box className={styles.textWrapper}>
        <AText
          breed="BU"
          align="center"
          color="txt_color_4"
          className={styles.noBonus}
        >
          {t(
            isHistory
              ? 'web.bonuses.history.nobonus.1'
              : 'web.bonuses.nobonus.1'
          )}
        </AText>

        <AText
          breed="BU"
          align="center"
          color="accent_color_4"
          className={styles.noBonus}
        >
          {t(
            isHistory
              ? 'web.bonuses.history.nobonus.2'
              : 'web.bonuses.nobonus.2'
          )}
        </AText>
      </Box>
      <Box className={styles.buttonsWrapper} direction="column">
        <Button
          size="xl"
          intent="primary"
          contentClass={styles.promosButton}
          onClick={() => push(promotions)}
        >
          <Box
            align="center"
            justify="between"
            className={styles.promosButtonWrapper}
          >
            <AText breed="B" size="xl">
              {t(
                isHistory
                  ? 'web.bonuses.history.nobonus.button'
                  : 'web.bonuses.nobonus.button'
              )}
            </AText>
            <Box padding="0 0 0 xs">
              <Icon size="xl" name="icons/general/arrow-right" />
            </Box>
          </Box>
        </Button>
        {!isHistory && (
          <HistoryButton size="xl" className={styles.historyButton} />
        )}
      </Box>
    </Box>
  );
};
