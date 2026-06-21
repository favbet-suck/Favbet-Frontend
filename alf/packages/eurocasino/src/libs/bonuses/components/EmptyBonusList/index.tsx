import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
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
      <Image className={styles.giftImage} name="general/gift" />
      <Box className={styles.textWrapper}>
        <AText
          breed="BU"
          size="xl"
          align="center"
          color="state_info"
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
          size="xl"
          align="center"
          color="state_info"
          className={styles.noBonus}
        >
          {t(
            isHistory
              ? 'web.bonuses.history.nobonus.2'
              : 'web.bonuses.nobonus.2'
          )}
        </AText>
      </Box>
      <Box className={styles.buttonsWrapper} direction="column" align="center">
        <Button
          size="l"
          intent="primary"
          actionType="color1"
          className={styles.promosBtn}
          contentClass={styles.promosButton}
          onClick={() => push(promotions)}
        >
          <Box
            align="center"
            justify="center"
            className={styles.promosButtonWrapper}
          >
            <AText breed="BU" size="s">
              {t(
                isHistory
                  ? 'web.bonuses.history.nobonus.button'
                  : 'web.bonuses.nobonus.button'
              )}
            </AText>
          </Box>
        </Button>
        {!isHistory && <HistoryButton className={styles.historyButton} />}
      </Box>
    </Box>
  );
};
