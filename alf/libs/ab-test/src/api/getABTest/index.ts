import { Camelized, camelizeKeys } from 'humps';
import { z } from 'zod';
import { post, validateScheme } from '@namespace/helpers';

const getABTestSchema = z.object({
  status: z.string(),
  data: z.object({
    items: z
      .array(
        z.object({
          name: z.string(),
          group: z.string()
        })
      )
      .default([])
  })
});

type GetABTestResponse = z.infer<typeof getABTestSchema>;

export const getABTest = (deviceId: string) =>
  post(`/service/segmentation/v3/abtests/get`, { device_id: deviceId })
    .then((response) => camelizeKeys(response) as Camelized<GetABTestResponse>)
    .then((response) => {
      validateScheme(getABTestSchema, response, {
        name: 'getABTest'
      });

      const { status, data } = response;
      return status === 'success' && Array.isArray(data?.items)
        ? data?.items
        : [];
    });
