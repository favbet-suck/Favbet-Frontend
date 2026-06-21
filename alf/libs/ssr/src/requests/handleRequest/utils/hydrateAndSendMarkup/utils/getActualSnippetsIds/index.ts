import { uniq } from 'lodash-es';
import { PageSettings } from '../../../../../../types/pageSettings';
import { PromoId, PromotionsData } from '../../../../../../types/promotions';
import { SnippetsIds } from '../../../../../../types/types';
import { getPromoSnippetsIds } from './utils/getPromoSnippetsIds';
import { getSnippetsIdsFromPageSettings } from './utils/getSnippetsIdsFromPageSettings';

interface GetActualSnippetsIdsProps {
  pageSettings?: PageSettings;
  promotions: PromotionsData;
  promoId: PromoId;
}

export const getActualSnippetsIds = ({
  pageSettings = {},
  promotions,
  promoId
}: GetActualSnippetsIdsProps): SnippetsIds =>
  uniq([
    ...getSnippetsIdsFromPageSettings(pageSettings),
    ...getPromoSnippetsIds({
      promotions,
      promoId
    })
  ]);
