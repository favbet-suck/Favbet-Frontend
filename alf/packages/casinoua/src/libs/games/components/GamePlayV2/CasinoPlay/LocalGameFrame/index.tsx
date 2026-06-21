import { useParams } from 'react-router';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  PureLauncher,
  useGetGameGoBackPath,
  useProvider
} from '@namespace/games';
import {
  CasinoTypeUnion,
  GameModeUnion,
  INormalizedGame
} from '@namespace/games/src/types';
import { useSearchParams } from '@namespace/router';

import styles from './index.module.css';

type LocalGameFrameProps = {
  mode?: GameModeUnion;
  fullScreenProviders?: string[];
  game: INormalizedGame;
  lobbyPageUrl: string;
  casinoType?: CasinoTypeUnion;
  setErrorCode?: (errorCode: string) => void;
};

export const LocalGameFrame: React.FC<LocalGameFrameProps> = ({
  mode,
  fullScreenProviders = [],
  game,
  lobbyPageUrl,
  setErrorCode
}) => {
  const otherSettings = useOtherSettings();
  const { casinoProvidersWithScrolling = [] } = otherSettings;
  const { provider = '' } = useParams();
  const { playMode } = useSearchParams();
  const { serviceId: providerServiceId } = useProvider(game?.provider);
  const isScrollingEnabled =
    casinoProvidersWithScrolling.includes(providerServiceId);
  const { gameGoBackPath } = useGetGameGoBackPath(lobbyPageUrl);

  return (
    <Box className={styles.wrapper}>
      <Box>
        <PureLauncher
          className={styles.iframe}
          gameId={game?.launchGameId}
          isFullScreenAllowed={fullScreenProviders.includes(providerServiceId)}
          isWithRedirect={false}
          playMode={mode || playMode}
          provider={provider}
          lobbyUrl={`${window.location.origin}${gameGoBackPath}`}
          scrolling={isScrollingEnabled ? 'yes' : 'no'}
          onLauncherError={setErrorCode}
          classNames={{
            loaderWrapper: styles.loaderWrapper,
            errorWrapper: styles.errorWrapper
          }}
        />
      </Box>
    </Box>
  );
};
