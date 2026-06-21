import { Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { NoData } from '../../../../components/common/NoData';

import styles from './index.module.css';

export const BonusesBlocked = () => {
  const { t } = useI18n();
  const { lobby } = useGeneralRoutes();

  return (
    <Box className={styles.emptyBonusListWrapper} justify="center">
      <NoData
        image="general/shield_exclamation"
        imageDataRole="bonuses-v2-bonus-hunter-image"
        titleKey="web.bonuses.blocked.1"
        titleSize="2xl"
        hintKey="web.bonuses.blocked.subtext"
        className={styles.noDataWrap}
        CustomActions={
          <Button
            component={LocalizedLink}
            to={lobby}
            actionType="color2"
            size="m"
            intent="primary"
          >
            {t('web.bonuses.blocked.button')}
          </Button>
        }
      />
    </Box>
  );
};
