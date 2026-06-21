import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';

import styles from '../../index.module.css';

export const NotVerifiedContent = () => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { profilePage } = useGeneralRoutes();

  const onButtonClick = () => {
    push(profilePage);
  };

  return (
    <Box align="center" direction="column" className={styles.wrapper}>
      <Box className={clsx([styles.bgImages, styles.bgNoVerifiedImages])} />

      <Box>
        <Box direction="column" className={styles.warningBlock}>
          <AText
            align="center"
            className={styles.infoVerifiedText}
            color="accent_color_4"
          >
            {t('web.games.verificationpopup.notverified.description.1')}
          </AText>

          <AText
            align="center"
            className={styles.infoVerifiedText}
            color="txt_color_4"
          >
            {t('web.games.verificationpopup.notverified.description.2')}
          </AText>
        </Box>
      </Box>
      <Box direction="column" className={styles.buttonContainer}>
        <Box className={styles.buttonDecorContainer}>
          <Box className={styles.buttonDoberman} />
          <Box className={clsx([styles.buttonPaw, styles.buttonPawRight])} />
          <Box className={clsx([styles.buttonPaw, styles.buttonPawLeft])} />
        </Box>
        <Button
          onClick={onButtonClick}
          fullWidth={true}
          intent="primary"
          isNextButton={true}
          actionType="color1"
          size="xl"
          className={styles.buttonIndex}
        >
          {t('web.games.verificationpopup.notverified.button')}
        </Button>
      </Box>
    </Box>
  );
};
