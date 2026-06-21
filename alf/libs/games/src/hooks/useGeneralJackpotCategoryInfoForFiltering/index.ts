import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { JACKPOT_CATEGORY_PAGINATION_DEFAULT } from '../../constants';
import { useGamesFeed } from '../../store';
import { JackpotsWidgetConfigType } from '../../types';

export const useGeneralJackpotCategoryInfoForFiltering = ({
  selectedProviderId,
  selectedCategoryId
}: {
  selectedProviderId: string;
  selectedCategoryId: string;
}) => {
  const {
    jackpotsWidgetConfig
  }: {
    jackpotsWidgetConfig?: JackpotsWidgetConfigType;
  } = useOtherSettings();

  const {
    jackpotsWidgetFeedName = '',
    jackpotCategoryPagination = JACKPOT_CATEGORY_PAGINATION_DEFAULT
  } = jackpotsWidgetConfig ?? {};

  const jackpotFeed = useGamesFeed(jackpotsWidgetFeedName);

  const isJackpotFeedEmpty = isEmpty(jackpotFeed?.categories?.data);

  const jackpotSelectedCategory =
    jackpotFeed?.categories?.data?.[selectedCategoryId];

  const isJackpotCategory = !!(
    selectedProviderId === jackpotCategoryPagination && jackpotSelectedCategory
  );

  const jackpotCategoryTitle = jackpotSelectedCategory?.title;

  const jackpotLogo = jackpotSelectedCategory?.logo;

  return {
    isJackpotCategory,
    jackpotCategoryTitle,
    isJackpotFeedEmpty,
    isSelectedProviderIsJackpot:
      selectedProviderId === jackpotCategoryPagination,
    jackpotLogo
  };
};
