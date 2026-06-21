import { useCallback } from 'react';
import { useHistory } from '@namespace/router';

type NavigateToGameLaunch = (
  gameUrl: string,
  options?: {
    isReplace?: boolean;
  }
) => void;

// const getIsRealModeFromUrl = (gameUrl: string) =>
//   new URLSearchParams(gameUrl?.split('?')?.[1] || '').get('playMode') ===
//   REAL_MODE;

// FYI: hook is used to navigate to the game launch page, handling extra pre-launch logic like deposit popups if needed.
// initially it was used to handle deposit popups before game launch, but now it's not needed, decided to keep it for possible future use

export const useNavigateToGameLaunch = () => {
  const { push, replace } = useHistory();

  const navigateToGameLaunch: NavigateToGameLaunch = useCallback(
    (gameUrl, { isReplace = false } = {}) => {
      const navigate = isReplace ? replace : push;
      // const isRealMode = getIsRealModeFromUrl(gameUrl);

      navigate(gameUrl);
    },
    [push, replace]
  );

  return navigateToGameLaunch;
};
