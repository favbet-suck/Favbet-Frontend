import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';

import styles from '../../index.module.css';

export const AdditionalDocumentRequiredNotOtherContent = () => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { additionalInformationRequired } = useGeneralRoutes();

  const onButtonClick = () => {
    push(additionalInformationRequired);
  };

  return (
    <Box align="center" direction="column" className={styles.wrapper}>
      <Box className={clsx([styles.bgImages, styles.bgNoVerifiedImages])} />
      <Box className={styles.stopLogo} />

      <Box>
        <Box direction="column" className={styles.warningBlock}>
          <AText
            align="center"
            className={styles.infoVerifiedText}
            color="txt_color_4"
          >
            {t(
              'web.games.verificationpopup.additionalinformationnotother.description'
            )}
          </AText>
        </Box>
      </Box>
      <Box className={styles.buttonContainer}>
        <Button
          onClick={onButtonClick}
          fullWidth={true}
          intent="primary"
          isNextButton={true}
          actionType="color1"
          size="xl"
        >
          {t('web.games.verificationpopup.notverified.button')}
        </Button>
      </Box>
    </Box>
  );
};
