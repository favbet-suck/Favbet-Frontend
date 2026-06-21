import { useEffect, useMemo } from 'react';
import { keyBy } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { useHistory, useMatchPath } from '@namespace/router';
import { DEFAULT_ACTIVE_TAG, PROMO_TYPES } from '../../constants';
import { EnabledPromoTypes, EnabledTags, ValidTags } from './types';

type PromotionsRoutesType = {
  enabledPromoTabs: EnabledPromoTypes;
  enabledTags: EnabledTags;
  validTags: ValidTags;
  isDisplayBonusesSectionToggle?: boolean;
};
export const usePromotionsRoutes = ({
  enabledPromoTabs = [],
  enabledTags = {},
  validTags = [],
  isDisplayBonusesSectionToggle = false
}: PromotionsRoutesType) => {
  const { replace } = useHistory();
  const { pathname } = useLocation();
  const { promotions, promotion, tournament } = useGeneralRoutes();
  const { category, tag } = useMatchPath([
    `${promotions}/:category`,
    `${promotions}/:category/:tag`
  ]);

  const currentTags = useMemo(
    () =>
      validTags?.length > 0 && !isDisplayBonusesSectionToggle
        ? keyBy(validTags, 'categoryName')
        : enabledTags,
    [enabledTags, isDisplayBonusesSectionToggle, validTags]
  );

  const defaultTag =
    Object.values(currentTags)[0]?.categoryName || DEFAULT_ACTIVE_TAG;
  const isCorrectTag =
    category === PROMO_TYPES.widget ||
    Object.keys(currentTags).some((currentTag) => currentTag === tag);
  const isCorrectCategory = enabledPromoTabs.find((type) => type === category);
  const isIncorrectPromoRoute = !isCorrectTag || !isCorrectCategory;
  const isEmptyPromoPage = pathname === `${promotion}/`;
  const isPromoPageDetails =
    pathname.includes(`${promotion}/`) || pathname.includes(`${tournament}/`);
  const isPromoPage = pathname.includes(`${promotions}/`);

  useEffect(() => {
    if (isEmptyPromoPage) {
      replace(promotions);
    }
  }, [isEmptyPromoPage, promotions, replace]);

  useEffect(() => {
    if (
      enabledPromoTabs.length > 0 &&
      isPromoPage &&
      (isEmptyPromoPage || (isIncorrectPromoRoute && !isPromoPageDetails))
    ) {
      const categoryToRedirect = isCorrectCategory
        ? category
        : enabledPromoTabs[0];
      replace(`${promotions}/${categoryToRedirect}/${defaultTag}`);
    }
  }, [
    pathname,
    enabledPromoTabs,
    promotions,
    replace,
    isCorrectCategory,
    defaultTag,
    isPromoPage,
    isEmptyPromoPage,
    isIncorrectPromoRoute,
    isPromoPageDetails,
    category
  ]);
};
