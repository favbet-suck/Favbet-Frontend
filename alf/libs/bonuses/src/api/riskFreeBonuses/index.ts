import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { postAsUriParameters, validateScheme } from '@namespace/helpers';
import { CrmRiskFreeBonusSchema } from '../../schemas';
import apiRoutes from '../apiRoutes';
import { getCrmBonusesCount } from '../getCrmBonusesCount';

type FilterParams = {
  currentPage?: number;
  pageSize?: number | string;
  language?: string;
  stateList: number[];
  bonusCurrency?: string;
};

const ListResponseSchema = z.object({
  errorCode: z.number(),
  errorText: z.string().optional(),
  pageSize: z.string().optional(),
  response: z.array(CrmRiskFreeBonusSchema).nullable()
});

type ListResponseType = z.infer<typeof ListResponseSchema>;
type CrmRiskFreeBonusType = z.infer<typeof CrmRiskFreeBonusSchema>;

const markRiskFreeBonus = (
  bonuses: CrmRiskFreeBonusType[]
): CrmRiskFreeBonusType[] =>
  bonuses.map((bonus) => ({
    ...bonus,
    typeCheckingBonusType: 'crm_risk_free'
  }));

export const getRiskFreeBonusesList = (
  filter: FilterParams,
  platform: string
): Promise<ListResponseType> => {
  const { currentPage, pageSize, language, stateList, bonusCurrency } = filter;

  return postAsUriParameters<ListResponseType>(
    apiRoutes.getRiskfreeList,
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
    .then((response) => camelizeKeys(response) as ListResponseType)
    .then((data) => {
      // need to normalize bonuses and add a new field for correct scheme checking
      const { response: bonusesList } = data;

      if (bonusesList) {
        return {
          ...data,
          response: markRiskFreeBonus(bonusesList)
        };
      }

      return data;
    })
    .then((response) => {
      validateScheme(ListResponseSchema, response, {
        name: 'getCrmRiskFreeBonusesList'
      });

      return response;
    });
};

export const getRiskFreeBonusesCount = (
  filter: FilterParams,
  platform: string
) => getCrmBonusesCount(filter, platform, apiRoutes.getRiskfreeCount);
