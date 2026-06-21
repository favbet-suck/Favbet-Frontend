import { AText, Box, Button } from '@alf/uikit';
import {
  DEMO_MODE,
  REAL_MODE,
  useGetGameGoBack,
  useGetGameURL,
  useGetLobbyPageUrl,
  useNavigateToGameLaunch,
  useProvider
} from '@namespace/games';
import { CasinoTypeUnion, INormalizedGame } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useSearchParams } from '@namespace/router';
import { FavoriteButton } from '../../../GameItem/FavoriteButton';

import styles from './index.module.css';

type PlayHeaderProps = {
  game: INormalizedGame;
  serviceURL: string;
  casinoType: CasinoTypeUnion;
};

export const PlayHeader = ({
  game,
  serviceURL,
  casinoType
}: PlayHeaderProps) => {
  const { name, gameCode, provider, providerId } = game;
  const { t } = useI18n();
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { playMode = DEMO_MODE, backTo = '' } = useSearchParams();
  const { serviceId: providerServiceId } = useProvider(providerId);
  const goBack = useGetGameGoBack(serviceURL, providerServiceId);

  const handleRealPlayClick = () => {
    navigateToGameLaunch(
      getGameURL({
        gameCode,
        gameProvider: provider,
        playMode: REAL_MODE,
        serviceURL: lobbyPageUrl,
        type: 'launch',
        backTo
      }),
      { isReplace: true }
    );
  };

  return (
    <Box align="center" justify="between" className={styles.header}>
      <Box align="center">
        <Icon
          name="icons/general/nav/left"
          color="txt_color_1"
          size="s"
          className={styles.backButton}
          onClick={goBack}
        />
        <AText
          breed="R"
          size="xl"
          color="txt_color_1"
          semibold={true}
          className={styles.name}
        >
          {name}
        </AText>
        <FavoriteButton
          iconSize="l"
          game={game}
          casinoType={casinoType}
          className={styles.favoriteButton}
          serviceURL={serviceURL}
          redirectToPlay={true}
        />
      </Box>
      <Box align="center">
        {playMode === DEMO_MODE && (
          <Box>
            <Box padding="0 ms 0 0" align="center">
              <AText breed="R" size="xl" color="txt_color_1">
                {t('games.demoInform')}
              </AText>
            </Box>
            <Button
              onClick={handleRealPlayClick}
              actionType="color1"
              intent="primary"
              size="l"
              iconRight={
                <Icon
                  size="s"
                  color="btn_primary_color_1"
                  name="icons/general/play_fill"
                />
              }
            >
              <AText breed="B" size="m">
                {t('games.playForReal')}
              </AText>
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};
