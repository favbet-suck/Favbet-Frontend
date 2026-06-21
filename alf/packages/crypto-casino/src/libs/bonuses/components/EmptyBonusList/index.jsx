import { Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { NoData } from '../../../../components/common/NoData';
import { HistoryButton } from '../HistoryButton';

import styles from './index.module.css';

export const EmptyBonusList = ({ isHistory = false }) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { promotions } = useGeneralRoutes();

  return (
    <Box
      className={
        isHistory
          ? styles.emptyBonusListHistoryWrapper
          : styles.emptyBonusListWrapper
      }
      justify="center"
    >
      <NoData
        image="general/gift"
        imageDataRole="bonuses-v2-bonus-hunter-image"
        titleKey="web.bonuses.nobonus.1"
        hintSecondRowKey="web.bonuses.nobonus.1.hint"
        titleSize="2xl"
        buttonHint="web.bonuses.nobonus.button"
        className={styles.noDataWrapper}
        CustomActions={
          <Box className={styles.buttonsWrapper} direction="column" gap="m">
            <Button
              color="color1"
              size="l"
              intent="primary"
              onClick={() => push(promotions)}
            >
              {t('web.bonuses.nobonus.button')}
            </Button>
            {!isHistory && <HistoryButton className={styles.historyButton} />}
          </Box>
        }
      />
    </Box>
  );
};
