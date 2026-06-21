import { useState } from 'react';
import {
  DEMO_MODE,
  REAL_MODE,
  useGetGameURL,
  useGetLobbyPageUrl
} from '@namespace/games';
import { useAuthorizationModal } from '@namespace/page-in-modal';
import {
  useAddSearchParams,
  useHistory,
  useRouteParams,
  useUrlParamManager
} from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';

// TODO: Check hook useGameLaunch from @namespace/games and replace this hook if it's possible
export const usePlayModeAndGameSetupState = ({
  casinoType,
  playModeFromSearchParams,
  supportDemo,
  isMobileLauncher
}) => {
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();

  const { gameCode, provider } = useRouteParams(
    isMobileLauncher
      ? `/:service/launch/:provider/:gameCode`
      : `/:service/show-game/:provider/:gameCode`
  );

  const { push } = useHistory();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const getGameURL = useGetGameURL();
  const addSearchParams = useAddSearchParams();
  const { deleteParam } = useUrlParamManager();

  const [isGameSetupVisible, setIsGameSetupVisible] = useState(true);

  const { onUserAuthSuccess } = useAuthorizationModal();

  const playMode =
    playModeFromSearchParams === REAL_MODE || !supportDemo
      ? REAL_MODE
      : DEMO_MODE;

  const setPlayModeHandler = (newPlayMode) => {
    if (newPlayMode === REAL_MODE && !isLoggedIn && userInfoLoaded) {
      push(
        getGameURL({
          gameCode,
          gameProvider: provider,
          playMode: REAL_MODE,
          serviceURL: lobbyPageUrl,
          type: 'launch'
        })
      );

      onUserAuthSuccess(() => {
        setIsGameSetupVisible(false);
        addSearchParams({ playMode: REAL_MODE });
      });

      return;
    }

    setIsGameSetupVisible(false);

    if (newPlayMode === DEMO_MODE) {
      deleteParam('playMode');
    } else {
      addSearchParams({ playMode: newPlayMode });
    }
  };

  return [
    {
      playMode,
      isGameSetupVisible
    },
    setPlayModeHandler
  ];
};
