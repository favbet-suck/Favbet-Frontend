import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { NotAllowedPlayInfo } from '../NotAllowedPlayInfo';
import { useGetGameLaunchError } from './useGetGameLaunchError';

import styles from './index.module.css';

type GameErrorProps = {
  errorCode: string | undefined;
};

export const GameError: React.FC<GameErrorProps> = ({ errorCode }) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const errorData = useGetGameLaunchError(errorCode);

  if (isEmpty(errorData)) {
    return <NotAllowedPlayInfo componentViewType={errorCode} />;
  }

  const {
    errorTextTranslationKey,
    formattedTextTranslationKey,
    linkTo,
    linkTextTranslationKey
  } = errorData;

  return (
    <Box
      direction="column"
      align="center"
      justify="center"
      className={styles.wrapper}
      gap="m"
    >
      <Box className={styles.stopLogo} />
      {formattedTextTranslationKey ? (
        <AText breed="BU" align="center" className={styles.infoTextContainer}>
          {formattedTextTranslationKey.map(({ type, text }) => (
            <AText
              key={text}
              breed="BU"
              align="center"
              className={styles.formattedInfoText}
              color={`${type}_color_4`}
            >
              {t(text)}
            </AText>
          ))}
        </AText>
      ) : (
        <AText className={styles.infoText} breed="BU" align="center">
          {t(errorTextTranslationKey as string)}
        </AText>
      )}

      <Box className={clsx([styles.bgImages, styles.bgLudomanImages])} />
      {linkTo && linkTextTranslationKey && (
        <Box className={styles.buttonLinkWrapper}>
          <Button
            onClick={() => push(linkTo)}
            intent="primary"
            actionType="color1"
            size="xl"
            isNextButton={true}
            fullWidth={true}
          >
            {t(linkTextTranslationKey)}
          </Button>
        </Box>
      )}
    </Box>
  );
};
