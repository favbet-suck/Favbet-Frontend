import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { IApiResponse } from '@namespace/games/src/types';
import { get } from '@namespace/helpers';
import { BettingTipDTO } from '../../types/bettingTip';

type ResponseType = IApiResponse<{
  items: BettingTipDTO[];
}>;

export const getBettingTips = async ({
  eventId,
  language
}: {
  eventId: number;
  language: string;
}) =>
  get<ResponseType>(
    `${ENDPOINTS.CASINO.SUGGESTER_GAMES.BETTING_TIPS}?event_id=${eventId}&language=${language}`
  ).then((response) => camelizeKeys<ResponseType>(response));
