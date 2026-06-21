import { Camelized, camelizeKeys } from 'humps';
import { z } from 'zod';
import { post, validateScheme } from '@namespace/helpers';

const getABTestWithAddSchema = z.object({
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

type GetABTestWithAddResponse = z.infer<typeof getABTestWithAddSchema>;

type ABTestConfig = {
  name: string;
};

export const getABTestWithAdd = (deviceId: string, tests: ABTestConfig[]) =>
  post(`/service/segmentation/v3/abtests/get`, {
    device_id: deviceId,
    add_to: tests
  })
    .then(
      (response) =>
        camelizeKeys(response) as Camelized<GetABTestWithAddResponse>
    )
    .then((response) => {
      validateScheme(getABTestWithAddSchema, response, {
        name: 'getABTestWithAdd'
      });

      const { status, data } = response;
      return status === 'success' && Array.isArray(data?.items)
        ? data?.items
        : [];
    });
