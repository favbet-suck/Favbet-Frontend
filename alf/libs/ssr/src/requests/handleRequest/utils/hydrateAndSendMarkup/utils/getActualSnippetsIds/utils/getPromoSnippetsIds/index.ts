import { keyBy, uniq } from 'lodash-es';
import {
  PromoId,
  PromotionsData
} from '../../../../../../../../types/promotions';
import { SnippetsIds } from '../../../../../../../../types/types';

interface GetPromoSnippetsIdsProps {
  promotions: PromotionsData;
  promoId: PromoId;
}

export const getPromoSnippetsIds = ({
  promotions,
  promoId
}: GetPromoSnippetsIdsProps): SnippetsIds => {
  const parsedPromotions = keyBy(promotions, 'promoId');
  const currentPromo = parsedPromotions[promoId || ''] || {};
  const {
    defaultDescriptionSnippetId,
    settingsPerCurrency = [],
    promotionPageItems = []
  } = currentPromo;

  const promotionPageSnippetsIds = promotionPageItems.reduce<string[]>(
    (acc, { item, snippetId }) => {
      if (item === 'htmlSnippet' && snippetId) {
        return [...acc, snippetId];
      }
      return acc;
    },
    []
  );

  const descriptionSnippetIds = settingsPerCurrency.reduce<string[]>(
    (acc, { descriptionSnippetId }) => {
      if (descriptionSnippetId) {
        return [...acc, descriptionSnippetId];
      }
      return acc;
    },
    []
  );

  return uniq(
    [
      ...(defaultDescriptionSnippetId ? [defaultDescriptionSnippetId] : []),
      ...promotionPageSnippetsIds,
      ...descriptionSnippetIds
    ].filter((i) => Boolean(i))
  );
};
