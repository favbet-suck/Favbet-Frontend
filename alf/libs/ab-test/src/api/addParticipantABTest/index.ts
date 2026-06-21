import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { post, validateScheme } from '@namespace/helpers';

const addParticipantABTestSchema = z.object({
  status: z.string(),
  data: z.object({
    name: z.string(),
    group: z.string()
  })
});

export const addParticipantABTest = (deviceId: string, abTestName: string) =>
  post(`/service/segmentation/v3/abtests/add-participant`, {
    device_id: deviceId,
    name: abTestName
  }).then((response) => {
    validateScheme(addParticipantABTestSchema, camelizeKeys(response), {
      name: 'addParticipantABTest'
    });

    return camelizeKeys(response);
  });
