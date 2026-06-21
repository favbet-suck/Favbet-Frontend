import { z } from 'zod';
import { postAsUriParameters, validateScheme } from '@namespace/helpers';

type FilterParams = {
  language?: string;
  stateList: number[];
};

const ResponseSchema = z.object({
  errorCode: z.number(),
  errorText: z.string(),
  response: z
    .object({
      bonusCount: z.number()
    })
    .nullable()
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const getCrmBonusesCount = (
  filter: FilterParams,
  platform: string,
  route: string
) => {
  const { language, stateList } = filter;
  return postAsUriParameters<ResponseType>(
    route,
    {
      state_list: stateList,
      lang: language,
      platform
    },
    true
  )
    .then((fullResponse) => {
      const { response, errorCode } = fullResponse;
      validateScheme(ResponseSchema, fullResponse, { name: 'crmBonusesCount' });

      return errorCode === 0 ? response?.bonusCount || 0 : 0;
    })
    .catch((e) => {
      console.error(e);

      return 0;
    });
};
