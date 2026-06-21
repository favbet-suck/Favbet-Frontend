import { z } from 'zod';
import { ENDPOINTS } from '@namespace/endpoints';
import { getResourceFromCms, validateScheme } from '@namespace/helpers';
import { BonusTemplatesImagesSchema } from '../../schemas';

type ResponseType = z.infer<typeof BonusTemplatesImagesSchema>;

const { CSR } = ENDPOINTS.CMS.BONUS_TEMPLATES_IMAGES;

export const getBonusTemplatesImages = () => {
  return getResourceFromCms<ResponseType>(CSR).then((response) => {
    validateScheme(BonusTemplatesImagesSchema, response, {
      name: 'getBonusTemplatesImages'
    });

    return response;
  });
};
