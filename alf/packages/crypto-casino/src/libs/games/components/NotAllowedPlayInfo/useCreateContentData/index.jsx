import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { UNAVAILABLE_VIEW_TYPES } from '../../../constants';

import styles from '../index.module.css';

export const useCreateContentData = (type) => {
  const { t } = useI18n();

  const { push } = useHistory();
  const { profilePage, verificationDocuments } = useGeneralRoutes();
  const email = useUserStore('email');

  const onButtonClick = () => {
    push(
      type === UNAVAILABLE_VIEW_TYPES.NOT_VERIFIED
        ? `${profilePage}?redirect=docs`
        : verificationDocuments
    );
  };

  const contentMap = {
    [UNAVAILABLE_VIEW_TYPES.LUDOMAN]: {
      backgroundClass: 'bgLudomanImages',
      title: (
        <Box direction="column" className={styles.warningBlock}>
          <AText
            breed="BU"
            align="center"
            className={styles.infoText}
            color="txt_color_4"
          >
            {t('web.games.ludoman.forbidden.1')}
          </AText>

          <Box wrap={true} justify="center" className={styles.textBlock}>
            <AText
              breed="BU"
              align="center"
              className={styles.infoText}
              color="accent_color_4"
            >
              {t('web.games.ludoman.forbidden.2')}
            </AText>
            <AText
              breed="BU"
              align="center"
              className={styles.infoText}
              color="txt_color_4"
            >
              {t('web.games.ludoman.forbidden.3')}
            </AText>
          </Box>
        </Box>
      ),
      text: (
        <AText breed="R" align="center" size="xl" color="txt_color_4">
          {t('web.games.ludoman.forbidden.subtext')}
        </AText>
      )
    },

    [UNAVAILABLE_VIEW_TYPES.NOT_VERIFIED]: {
      backgroundClass: 'bgNoVerifiedImages',
      title: (
        <Box className={clsx([styles.warningBlock, styles.warningNoVerified])}>
          <AText
            align="center"
            breed="BU"
            className={styles.infoVerifiedText}
            color="txt_color_4"
          >
            {t('web.games.verificationpopup.notverified.description.1')}
          </AText>

          <AText
            align="center"
            breed="BU"
            className={styles.infoVerifiedText}
            color="accent_color_4"
          >
            {t('web.games.verificationpopup.notverified.description.2')}
          </AText>
          <AText
            align="center"
            breed="BU"
            className={styles.infoVerifiedText}
            color="txt_color_4"
          >
            {t('web.games.verificationpopup.notverified.description.3')}
          </AText>
        </Box>
      ),
      button: (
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
      )
    },

    [UNAVAILABLE_VIEW_TYPES.PASSPORT_IN_VERIFICATION]: {
      backgroundClass: 'bgNoVerifiedImages',
      title: (
        <Box direction="column" className={styles.warningBlock}>
          <AText
            align="center"
            breed="BU"
            className={styles.infoVerifiedText}
            color="txt_color_4"
          >
            {t('web.games.verificationpopup.inverification.description')}
          </AText>
        </Box>
      )
    },

    [UNAVAILABLE_VIEW_TYPES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER]: {
      backgroundClass: 'bgNoVerifiedImages',
      title: (
        <Box direction="column" className={styles.warningBlock}>
          <AText
            align="center"
            breed="BU"
            className={styles.infoVerifiedText}
            color="txt_color_4"
          >
            {t(
              'web.games.verificationpopup.additionalinformationother.description',
              [email]
            )}
          </AText>
        </Box>
      )
    },

    [UNAVAILABLE_VIEW_TYPES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER]: {
      backgroundClass: 'bgNoVerifiedImages',
      title: (
        <Box direction="column" className={styles.warningBlock}>
          <AText
            align="center"
            breed="BU"
            className={styles.infoVerifiedText}
            color="txt_color_4"
          >
            {t(
              'web.games.verificationpopup.additionalinformationnotother.description'
            )}
          </AText>
        </Box>
      ),
      button: (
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
      )
    }
  };

  return contentMap[type] || {};
};
