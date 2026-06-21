import { Camelized } from 'humps';
import { GetJackpotByProviderAndJackpotCodeResponseType } from '../../hooks/api/getJackpotByProviderAndJackpotCode';
import { ProvidersJackpotsDataType } from '../../store/types';
import { JackpotTypeUnion } from '../../types';
import { getProviderJackpotIdentifier } from '../getProviderJackpotIdentifier';

export const normalizeProvidersJackpots = (
  preparedJackpotsResults: (Camelized<GetJackpotByProviderAndJackpotCodeResponseType> | null)[]
): ProvidersJackpotsDataType =>
  preparedJackpotsResults.reduce((acc, jackpotRes) => {
    const jackpotLevels: JackpotTypeUnion[] = [
      'mega',
      'major',
      'minor',
      'mini'
    ];
    const preparedJackpotLevels = jackpotLevels
      .map((jackpotType) =>
        jackpotRes?.data?.items?.find((item) => item.type === jackpotType)
      )
      .filter(
        (jackpot) =>
          // this will filter-out "invalid" jackpot-levels
          // eslint-disable-next-line eqeqeq
          jackpot?.lastWin != undefined || jackpot?.maxWin != undefined
      );
    const jackpotTotalData = jackpotRes?.data?.items?.find(
      (jackpotLevelItem) => jackpotLevelItem.type === 'total'
    );
    if (!jackpotTotalData) {
      return acc;
    }

    return {
      ...acc,
      [getProviderJackpotIdentifier(
        String(jackpotTotalData.providerId),
        jackpotTotalData.extra
      )]: { total: jackpotTotalData, levels: preparedJackpotLevels }
    };
  }, {});
