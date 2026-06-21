import { Camelized, camelizeKeys } from 'humps';
import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { post, validateScheme } from '@namespace/helpers';

const abSegmentItemSchema = z.object({
  userId: z.number(),
  segmentId: z.number(),
  createdAt: z.string()
});

const getSegmentsListSchema = z.object({
  status: z.string(),
  data: z.object({
    items: z.array(abSegmentItemSchema),
    meta: z.object({
      pageSize: z.number(),
      pageCount: z.number(),
      pageNumber: z.number(),
      totalCount: z.number()
    })
  })
});

type ABSegmentItem = z.infer<typeof abSegmentItemSchema>;

type GetSegmentsListResponse = {
  status: string;
  data: {
    items: ABSegmentItem[];
    meta: {
      pageSize: number;
      pageCount: number;
      pageNumber: number;
      totalCount: number;
    };
  };
};

export const getSegmentsList = () =>
  post<GetSegmentsListResponse>(ENDPOINTS.USER.GET_SEGMENTS, {})
    .then(
      (response) => camelizeKeys(response) as Camelized<GetSegmentsListResponse>
    )
    .then((response) => {
      validateScheme(getSegmentsListSchema, response, {
        name: 'getSegmentsList'
      });

      return response?.data;
    })
    .catch((error) => {
      console.error('Failed to fetch AB segments:', error);
    });
