import { useMemo } from 'react';
import { useComponentConfig } from '@namespace/cms';
import { useGetLobbyPageUrl } from '../../hooks';
import type { IGamesConfig } from '../../types';

export const useGameListCommonProps = () => {
  const {
    casinoType,
    showTags = true,
    showGameNames,
    showAnimation
  }: IGamesConfig = useComponentConfig();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

  const controls = useMemo(
    () => ({
      serviceURL: lobbyPageUrl,
      hasFavoriteButton: true
    }),
    [lobbyPageUrl]
  );
  const gamesListConfig = useMemo<IGamesConfig>(
    () => ({
      showTags,
      casinoType,
      showGameNames,
      showAnimation
    }),
    [showTags, casinoType, showGameNames, showAnimation]
  );

  return { controls, config: gamesListConfig, casinoType };
};
