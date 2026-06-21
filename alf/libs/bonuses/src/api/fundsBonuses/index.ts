import { z } from 'zod';
import { postAsUriParameters, validateScheme } from '@namespace/helpers';
import { CrmFundsBonusSchema } from '../../schemas';
import { FilterParams } from '../../types';
import { handleAcceptResponse } from '../acceptBonus';
import apiRoutes from '../apiRoutes';
import { getCrmBonusesCount } from '../getCrmBonusesCount';

const AcceptResponseSchema = z.object({
  errorCode: z.number(),
  errorText: z.string(),
  response: z.string().optional().nullable()
});

type AcceptResponseType = z.infer<typeof AcceptResponseSchema>;

const ListResponseSchema = z.object({
  errorCode: z.number(),
  errorText: z.string().optional(),
  pageSize: z.string().optional(),
  response: z.array(CrmFundsBonusSchema).nullable()
});

type ListResponseType = z.infer<typeof ListResponseSchema>;
type CrmFundsBonusType = z.infer<typeof CrmFundsBonusSchema>;

const markAsFundsBonus = (bonuses: CrmFundsBonusType[]): CrmFundsBonusType[] =>
  bonuses.map((bonus) => ({
    ...bonus,
    typeCheckingBonusType: 'crm_funds'
  }));

export const getFundsBonusesList = (filter: FilterParams, platform: string) => {
  const { currentPage, pageSize, language, stateList, bonusCurrency } = filter;

  return postAsUriParameters<ListResponseType>(
    apiRoutes.getBonusList,
    {
      state_list: stateList,
      lang: language,
      page: currentPage,
      page_size: pageSize,
      platform,
      bonusCurrency
    },
    true
  )
    .then((data) => {
      // need to normalize bonuses and add a new field for correct scheme checking
      const { response: bonusesList } = data;

      if (bonusesList) {
        return {
          ...data,
          response: markAsFundsBonus(bonusesList)
        };
      }

      return data;
    })
    .then((response) => {
      validateScheme(ListResponseSchema, response, {
        name: 'getCrmFundsBonusesList'
      });

      return response;
    });
};

export const getFundsCrmBonusesCount = (
  filter: FilterParams,
  platform: string
) => getCrmBonusesCount(filter, platform, apiRoutes.getBonusCount);

export const acceptWager = async (
  bonusId: number,
  language: string,
  platform: string
) => {
  const params = {
    bonus_id: bonusId,
    lang: language,
    platform
  };
  const response = await postAsUriParameters<AcceptResponseType>(
    apiRoutes.crmAcceptWager,
    params
  );

  validateScheme(AcceptResponseSchema, response, { name: 'acceptFundsBonus' });
  return handleAcceptResponse(params, 'updwinbackstate', response);
};
