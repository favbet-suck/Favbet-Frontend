import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const EmptyProfile = () => {
  const { t } = useI18n();
  const { profilePage } = useGeneralRoutes();

  return (
    <Box
      direction="column"
      gap="ms"
      align="center"
      justify="center"
      padding="xxxl m m m"
    >
      <Image name="general/blocked" className={styles.image} />
      <AText breed="BU" color="state_info" size="xl" align="center">
        {t('personalOffice.balance.sw.withdraw.not_verified.message')}
      </AText>

      <Button
        intent="primary"
        actionType="color1"
        size="xl"
        component={LocalizedLink}
        to={profilePage}
      >
        {t('personalOffice.balance.sw.withdraw.not_verified.button')}
      </Button>
    </Box>
  );
};
