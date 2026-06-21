import { SECTION_TYPES } from '../../constants';
import { IProviderJackpotCmsConfig } from '../../types';
import { getProviderJackpotIdentifier } from '../getProviderJackpotIdentifier';

export const getPreparedJackpots = (
  jackpots: IProviderJackpotCmsConfig[] = []
) =>
  jackpots
    .filter((jackpot) => jackpot.showJackpotWidget)
    .map((jp) => ({
      ...jp,
      type: SECTION_TYPES.JACKPOT_PROVIDER,

      id: getProviderJackpotIdentifier(jp.providerId, jp.jackpotCode)
    }));
