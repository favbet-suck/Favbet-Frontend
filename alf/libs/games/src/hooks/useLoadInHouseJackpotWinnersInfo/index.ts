import { useEffect } from 'react';
import { uniq } from 'lodash-es';
import { useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import {
  inHouseJackpotsActions,
  useGetMissingGameIds
} from '../../jackpotsStore';

export const useLoadInHouseJackpotWinnersInfo = (
  winnersGamesLaunchIds: string[]
) => {
  const { FETCH_IN_HOUSE_JACKPOT_WINNERS_GAMES } = inHouseJackpotsActions;
  const platform = useGetPlatform();

  const missingGameIds = useGetMissingGameIds(winnersGamesLaunchIds);
  const { language: lang } = useI18n();

  useEffect(() => {
    if (missingGameIds.length) {
      FETCH_IN_HOUSE_JACKPOT_WINNERS_GAMES(uniq(missingGameIds), {
        lang,
        platform
      });
    }
  }, [winnersGamesLaunchIds]);
};
