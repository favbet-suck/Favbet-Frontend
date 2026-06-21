import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useGetGameLaunchError } from './useGetGameLaunchError';

import styles from './index.module.css';

export const GameError = ({ errorCode, isShowButtonErrorPage = true }) => {
  const { t } = useI18n();
  const { push } = useHistory();

  const errorData = useGetGameLaunchError(errorCode);
  const {
    errorTextTranslationKey,
    errorSubTextTranslationKey,
    linkTo,
    linkTextTranslationKey
  } = errorData;

  return (
    <Box
      direction="column"
      align="center"
      justify="center"
      className={clsx([styles.wrapper])}
    >
      <Image
        className={styles.image}
        name="general/shield_exclamation"
        alt="error"
      />
      <AText
        color="po_txt_color_1"
        className={styles.text}
        size="l"
        breed="BU"
        align="center"
      >
        {t(errorTextTranslationKey)}
      </AText>
      {errorSubTextTranslationKey && (
        <AText
          color="po_txt_color_1"
          size="m"
          className={styles.subText}
          breed="R"
          align="center"
        >
          {t(errorSubTextTranslationKey)}
        </AText>
      )}

      {linkTo && isShowButtonErrorPage && (
        <Box className={styles.buttonLinkWrapper}>
          <Button
            onClick={() => push(linkTo)}
            intent="primary"
            actionType="color2"
            size="s"
          >
            {t(linkTextTranslationKey)}
          </Button>
        </Box>
      )}
    </Box>
  );
};
