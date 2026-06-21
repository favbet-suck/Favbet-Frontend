import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { getRootPath } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useIsAddictedUser } from '@namespace/user/src/store';
import useUnavailableGame from './hooks/useUnavailableGame';

import styles from './index.module.css';

export const UnavailablePlay = ({
  withoutButton
}: {
  withoutButton?: boolean;
}) => {
  const { pathname } = useLocation();
  const { push } = useHistory();
  const rootPath = getRootPath(pathname);
  const generalRoutes = useGeneralRoutes();
  const {
    verificationToasts: { notVerifiedUserToastRoute } = {}
  }: { verificationToasts?: { notVerifiedUserToastRoute?: string } } =
    useOtherSettings() || {};
  const isAddictedUser = useIsAddictedUser();
  const { titleText, buttonText } = useUnavailableGame();

  const currentRoute =
    generalRoutes[notVerifiedUserToastRoute ?? 'profileDocuments'];

  const onButtonClick = useCallback(() => {
    if (isAddictedUser) {
      push(rootPath);
    } else {
      push(currentRoute);
    }
  }, [rootPath, currentRoute, isAddictedUser, push]);

  return (
    <Box
      direction="column"
      align="center"
      className={styles.wrapper}
      data-role="unavailable-play-wrapper"
    >
      <Image
        name="general/video-crash"
        alt="game"
        width="90px"
        height="90px"
        data-role="unavailable-play-image"
      />
      <AText
        className={styles.title}
        size="2xl"
        color="txt_color_3"
        data-role="unavailable-play-title"
      >
        {titleText}
      </AText>

      {buttonText && !withoutButton ? (
        <Button
          onClick={onButtonClick}
          className={styles.button}
          actionType="color2"
          size="l"
          data-role="unavailable-play-button"
        >
          {buttonText}
        </Button>
      ) : null}
    </Box>
  );
};
