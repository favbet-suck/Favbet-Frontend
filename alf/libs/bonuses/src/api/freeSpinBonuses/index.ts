import { z } from 'zod';
import { postAsUriParameters, validateScheme } from '@namespace/helpers';
import { CrmFreeSpinBonusSchema } from '../../schemas';
import { handleAcceptResponse } from '../acceptBonus';
import apiRoutes from '../apiRoutes';
import { getCrmBonusesCount } from '../getCrmBonusesCount';

type FilterParams = {
  currentPage?: number;
  pageSize?: number | string;
  language?: string;
  stateList: number[];
  bonusCurrency?: string;
};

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
  response: z.array(CrmFreeSpinBonusSchema).nullable()
});

type ListResponseType = z.infer<typeof ListResponseSchema>;
type CrmFreeSpinBonusType = z.infer<typeof CrmFreeSpinBonusSchema>;

const markAsFreeSpinBonus = (
  bonuses: CrmFreeSpinBonusType[]
): CrmFreeSpinBonusType[] =>
  bonuses.map((bonus) => ({
    ...bonus,
    typeCheckingBonusType: 'crm_free_spins'
  }));

export const getFreeSpinBonusesList = (
  filter: FilterParams,
  platform: string
) => {
  const { currentPage, pageSize, language, stateList, bonusCurrency } = filter;

  return postAsUriParameters<ListResponseType>(
    apiRoutes.getFreespinList,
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
          response: markAsFreeSpinBonus(bonusesList)
        };
      }

      return data;
    })
    .then((response) => {
      validateScheme(ListResponseSchema, response, {
        name: 'getCrmFreeSpinsBonusesList'
      });

      return response;
    });
};

export const getFreeSpinBonusesCount = (
  filter: FilterParams,
  platform: string
) => getCrmBonusesCount(filter, platform, apiRoutes.getFreespinCount);

export const acceptWager = async (
  freespinId: number,
  language: string,
  platform = ''
) => {
  const params = {
    bonus_id: freespinId,
    lang: language,
    platform
  };
  const response = await postAsUriParameters<AcceptResponseType>(
    apiRoutes.crmAcceptAWS,
    params
  );

  validateScheme(AcceptResponseSchema, response, {
    name: 'acceptFreespinBonus'
  });
  return handleAcceptResponse(params, 'updwinbackstatefs', response);
};
