import { Camelized, camelizeKeys } from 'humps';
import { z } from 'zod';
import { post, validateScheme } from '@namespace/helpers';

const addUserToSegmentSchema = z.object({
  status: z.string(),
  data: z.object({})
});

type AddUserToSegmentResponse = {
  status: string;
  data: Record<string, unknown>;
};

export const addUserToSegment = (segmentId: number) =>
  post<AddUserToSegmentResponse>(
    '/service/segmentation/v3/users/create-segment',
    {
      segment_id: segmentId
    }
  )
    .then(
      (response) =>
        camelizeKeys(response) as Camelized<AddUserToSegmentResponse>
    )
    .then((response) => {
      validateScheme(addUserToSegmentSchema, response, {
        name: 'addUserToSegment'
      });

      const { status, data } = response;
      return status === 'success' ? data : {};
    })
    .catch((error) => {
      console.error('Failed to add AB segment:', error);
    });
