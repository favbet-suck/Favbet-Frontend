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
  const errorData = useGetGameLaunchError();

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
      gap="lg"
    >
      <Box className={styles.stopLogo} />
      <Box direction="column" align="center" gap="s">
        <AText size="xl" breed="BU" align="center" color="po_txt_color_1">
          {t(errorTextTranslationKey as string)}
        </AText>

        <Box
          direction="column"
          align="center"
          className={styles.infoTextContainer}
        >
          {formattedTextTranslationKey?.map(({ text }) => (
            <AText
              key={text}
              size="m"
              breed="R"
              align="center"
              color="po_txt_color_1"
            >
              {t(text)}
            </AText>
          ))}
        </Box>
      </Box>

      {linkTo && linkTextTranslationKey && (
        <Box>
          <Button
            onClick={() => push(linkTo)}
            intent="tertiary"
            actionType="color1"
            size="l"
          >
            {t(linkTextTranslationKey)}
          </Button>
        </Box>
      )}
    </Box>
  );
};
