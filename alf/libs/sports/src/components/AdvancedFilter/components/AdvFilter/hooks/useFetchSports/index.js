import { useContext, useEffect } from 'react';
import { path } from 'ramda';
import { SiteSettingsContext } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { MODE } from '../../../../../../constants';
import {
  advFilterActions,
  useAdvFilterStore
} from '../../../../../../storeAdvFilter';

const { FETCH_ADV_FILTER_SPORTS } = advFilterActions;

export const useFetchSports = () => {
  const { language } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const partnerId = path([0, 'siteConfig', 'partnerId'])(
    useContext(SiteSettingsContext)
  );
  const isAdvFilterSportsLoaded = useAdvFilterStore('isAdvFilterSportsLoaded');

  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

    if (isAdvFilterSportsLoaded) {
      return;
    }

    FETCH_ADV_FILTER_SPORTS({
      lang: language,
      serviceId: MODE.PRE_MATCH,
      partnerId
    });
  }, [isAdvFilterSportsLoaded, language, partnerId, isLoggedIn]);
};
