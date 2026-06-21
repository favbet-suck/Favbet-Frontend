import { camelizeKeys } from 'humps';
import { jackpotWinsStates } from '@namespace/bonuses/src/constants';
import { ENDPOINTS } from '@namespace/endpoints';
import { postAsJson } from '@namespace/helpers';
import { IApiResponseV2, JackpotWin } from '../../../types';

export const getJackpotWins = async (
  jackpotStatuses = {
    statuses: [
      jackpotWinsStates.ACCEPTED,
      jackpotWinsStates.AVAILABLE,
      jackpotWinsStates.EXPIRED
    ]
  }
) => {
  const response = await postAsJson<IApiResponseV2<JackpotWin[]>>(
    ENDPOINTS.CASINO.JACKPOT.LIST,
    jackpotStatuses
  );
  return camelizeKeys<IApiResponseV2<JackpotWin[]>>(response);
};
