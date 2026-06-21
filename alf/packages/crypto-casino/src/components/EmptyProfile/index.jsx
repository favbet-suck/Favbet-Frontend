import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const CasinoUaEmptyProfile = () => {
  const { t } = useI18n();
  const { profilePage } = useGeneralRoutes();
  return (
    <Box align="center" direction="column">
      <Box
        className={styles.wrapper}
        align="center"
        direction="column"
        padding="l m m"
      >
        <Image name="general/not_verified" />
        <AText align="center" breed="B" color="po_txt_color_1" size="l">
          {t('personalOffice.documents.shortRegistration.infoPart1')}
        </AText>
        <Button
          isNextButton={true}
          intent="primary"
          actionType="color1"
          size="xl"
          className={styles.button}
          component={LocalizedLink}
          to={profilePage}
        >
          {t('personalOffice.documents.shortRegistration.button')}
        </Button>
      </Box>
    </Box>
  );
};

export default CasinoUaEmptyProfile;
