import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import { IApiResponse } from '../../../types';

export const acceptJackpotWin = (
  jackpotId: number
): Promise<IApiResponse<null>> =>
  post(ENDPOINTS.CASINO.JACKPOT.ACCEPT, {
    id: jackpotId
  });
