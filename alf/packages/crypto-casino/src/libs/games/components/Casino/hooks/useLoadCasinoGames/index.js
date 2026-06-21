import {
  CASINO_TYPE,
  useGetFeedName,
  useLoadCasinoData,
  usePragmaticData
} from '@namespace/games';
import { LOBBY_GAMES_SECTION_COUNT } from '../../../../constants';

export const useLoadCasinoGames = (casinoType) => {
  const feedName = useGetFeedName(casinoType);

  // const { isDesktop } = useDeviceStore();

  usePragmaticData({
    casinoType: CASINO_TYPE.CASINO_LIVE,
    lobbyCasinoType: casinoType,
    defaultFeedName: feedName
  });
  useLoadCasinoData({
    feedNames: feedName,
    casinoType,
    limit: LOBBY_GAMES_SECTION_COUNT
  });
};
