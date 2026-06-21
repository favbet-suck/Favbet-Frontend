import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';

export const useGetCasinoLobbyConfigs = () => {
  const { isDesktop } = useDeviceStore();
  const {
    isGameCardsMinimisedConfig = false,
    areCustomGamesSizesOnLobby = false,
    isDesktopHorizontalScrollConfig = false
  } = useOtherSettings();

  return useMemo(
    () => ({
      areCustomGamesSizesOnLobby,
      areGamesCardsMinimised: Boolean(!isDesktop && isGameCardsMinimisedConfig),
      isDesktopHorizontalScroll: isDesktopHorizontalScrollConfig && isDesktop
    }),
    [
      areCustomGamesSizesOnLobby,
      isDesktop,
      isGameCardsMinimisedConfig,
      isDesktopHorizontalScrollConfig
    ]
  );
};
