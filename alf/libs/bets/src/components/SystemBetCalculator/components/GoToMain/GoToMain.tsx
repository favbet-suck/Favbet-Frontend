import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

export const GoToMain = () => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { home } = useGeneralRoutes();

  return (
    <Box
      className={styles.wrapper}
      direction="column"
      align="center"
      padding="xxxl m 0 m"
    >
      <Image
        data-role="go-to-main-image"
        name="general/only_pc"
        alt="goToMain"
      />
      <AText
        data-role="go-to-main-text"
        className={styles.goToMainText}
        breed="B"
        size="xl"
        color="txt_color_3"
        align="center"
      >
        {t('system-bet-calculator.goToMain.text')}
      </AText>
      <Button
        data-role="go-to-main-btn"
        size="xl"
        intent="primary"
        actionType="color1"
        className={styles.goToMainBtn}
        onClick={() => push(home)}
      >
        {t('system-bet-calculator.goToMain.btn')}
      </Button>
    </Box>
  );
};
