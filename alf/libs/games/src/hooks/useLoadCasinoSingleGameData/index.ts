import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useGetUserSegments } from '@namespace/segments';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { IS_USE_PLEX_API } from '../../constants';
import {
  gamesStoreActions,
  useGamesStore,
  useGetGame,
  useProvider
} from '../../store';
import { CasinoTypeUnion } from '../../types';
import { useFailedToLoadErrorNotification } from '../useFailedToLoadErrorNotification';
import { useLoadFavoritesList } from '../useLoadFavoritesList';
import { useOnLangPlatformChange } from '../usePlexCasinoGamesSectionPagination/hooks/useOnLangPlatformChange';
import { useResetDataOnLangPlatformChange } from '../useResetDataOnLangPlatformChange';

const { GET_GAME, GET_PROVIDER, PLEX_GET_GAMES } = gamesStoreActions;

const useLoadCasinoSingleGameDataOld = ({
  gameId,
  providerId,
  casinoType
}: {
  gameId: string;
  providerId: string;
  casinoType: CasinoTypeUnion;
}) => {
  const games = useGamesStore('games');
  const isGameAlreadyLoaded = !isEmpty(games.data[gameId]);
  const platform = useGetPlatform();
  const { userSegmentsNames: userSegments } = useGetUserSegments();
  const { userInfoLoaded } = useUserInfoLoaded();

  const [isGameDataLoading, setIsGameDataLoading] = useState(false);
  const [isGameDataLoaded, setIsGameDataLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        if (
          !isGameAlreadyLoaded &&
          gameId &&
          !isGameDataLoaded &&
          !isGameDataLoading &&
          userInfoLoaded
        ) {
          setIsGameDataLoading(true);

          const { success } = await GET_GAME({
            gameId,
            platform,
            userSegments
          });

          if (success) {
            await GET_PROVIDER(providerId);
          }

          setIsGameDataLoaded(true);
          setIsGameDataLoading(false);
        }
      } catch (e) {
        console.error(e);

        setIsGameDataLoaded(true);
        setIsGameDataLoading(false);
      }
    })();
  }, [
    gameId,
    providerId,
    isGameDataLoaded,
    isGameDataLoading,
    isGameAlreadyLoaded,
    platform,
    userSegments,
    userInfoLoaded
  ]);

  useLoadFavoritesList(casinoType);

  return {
    isSingleGameDataLoaded: isGameAlreadyLoaded || isGameDataLoaded,
    isGameDataLoading,
    platform
  };
};

const useLoadCasinoSingleGameDataPlex = ({
  gameId,
  providerId,
  casinoType,
  feedName
}: {
  gameId: string;
  providerId: string;
  casinoType: CasinoTypeUnion;
  feedName: string;
}) => {
  const errorCallback = useFailedToLoadErrorNotification();

  const provider = useProvider(providerId);
  const isProviderLoaded = Boolean(provider.id);

  const game = useGetGame(gameId);
  const isGameAlreadyLoaded = Boolean(game?.gameId);

  const platform = useGetPlatform();
  const { userSegmentsNames: userSegments } = useGetUserSegments();
  const { userInfoLoaded } = useUserInfoLoaded();
  const [isGameDataLoading, setIsGameDataLoading] = useState(false);
  const [isGameDataError, setIsGameDataError] = useState(false);
  const [isGameDataLoaded, setIsGameDataLoaded] = useState(false);
  const { language: lang } = useI18n();
  useOnLangPlatformChange(() => setIsGameDataLoading(false));

  const isSingleGameDataLoaded =
    (isGameAlreadyLoaded && isProviderLoaded) ||
    isGameDataError ||
    isGameDataLoaded;

  useEffect(() => {
    (async () => {
      try {
        if (
          !isSingleGameDataLoaded &&
          gameId &&
          !isGameDataLoading &&
          feedName &&
          userInfoLoaded
        ) {
          setIsGameDataLoading(true);

          const data = await PLEX_GET_GAMES({
            filter: { id: [gameId] },
            platform,
            userSegments,
            lang,
            isSetProviderData: true,
            errorCallback
          });
          if (!data.success) {
            setIsGameDataError(true);
          }

          const games = (data as unknown as { data?: { id: string }[] })?.data;
          if (!games?.length) {
            setIsGameDataError(true);
          }

          setIsGameDataLoading(false);
          setIsGameDataLoaded(true);
        }
      } catch (e) {
        console.error(e);

        setIsGameDataError(true);
        setIsGameDataLoaded(true);
        setIsGameDataLoading(false);
      }
    })();
  }, [
    gameId,
    providerId,
    isGameDataLoading,
    platform,
    userSegments,
    feedName,
    lang,
    userInfoLoaded,
    isSingleGameDataLoaded,
    errorCallback
  ]);

  useLoadFavoritesList(casinoType);

  useResetDataOnLangPlatformChange(() => setIsGameDataError(false));

  return {
    isSingleGameDataLoaded,
    isGameDataLoading,
    platform
  };
};

export const useLoadCasinoSingleGameData = IS_USE_PLEX_API
  ? useLoadCasinoSingleGameDataPlex
  : useLoadCasinoSingleGameDataOld;
