import { useContext, useEffect } from 'react';
import { map, path, pipe, reject } from 'ramda';
import { SiteSettingsContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { MODE } from '../../../../../../constants';
import {
  advFilterActions,
  useAdvFilterStore
} from '../../../../../../storeAdvFilter';

const { FETCH_ADV_FILTER_TOURNAMENTS } = advFilterActions;

export const useFetchTournaments = (categoryIds) => {
  const { language } = useI18n();
  const partnerId = path([0, 'siteConfig', 'partnerId'])(
    useContext(SiteSettingsContext)
  );
  const advFilterTournamentsByCategoryId = useAdvFilterStore(
    'advFilterTournamentsByCategoryId'
  );

  useEffect(() => {
    if (categoryIds == null || categoryIds.length === 0) {
      return;
    }

    const newCategoryIds = pipe(
      map(Number),
      reject((cId) => cId in advFilterTournamentsByCategoryId)
    )(categoryIds);

    if (newCategoryIds.length === 0) {
      return;
    }

    FETCH_ADV_FILTER_TOURNAMENTS({
      categoryIds: newCategoryIds,
      lang: language,
      serviceId: MODE.PRE_MATCH,
      partnerId
    });
  }, [advFilterTournamentsByCategoryId, categoryIds, language, partnerId]);
};
