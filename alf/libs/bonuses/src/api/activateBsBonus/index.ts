import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { pathToUrl, post, validateScheme } from '@namespace/helpers';

const ResponseSchema = z.object({
  data: z.union([z.tuple([]), z.object({})]),
  errorCode: z.string().optional(),
  message: z.string().optional(),
  status: z.string()
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const activateBsBonus = ({
  bonusId,
  triggeredCurrency
}: {
  bonusId: number;
  triggeredCurrency?: string | null;
}) => {
  const pathUrl = pathToUrl(ENDPOINTS.PREWAGER.ACTIVATE_BONUS, {
    bonusId
  });

  return post<ResponseType>(
    pathUrl,
    triggeredCurrency ? { triggered_currency: triggeredCurrency } : undefined
  ).then((response) => {
    const { status, errorCode } = response;
    validateScheme(ResponseSchema, response, {
      name: 'acceptBsBonus'
    });

    return status === 'success'
      ? Promise.resolve(true)
      : Promise.reject(errorCode);
  });
};
