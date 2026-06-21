import { useContext, useEffect } from 'react';
import { path } from 'ramda';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { MODE } from '../../../../../../constants';
import { advFilterActions } from '../../../../../../storeAdvFilter';

const { FETCH_ADV_FILTER } = advFilterActions;

export const useFetchFilter = () => {
  const { language } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const partnerId = path([0, 'siteConfig', 'partnerId'])(
    useContext(SiteSettingsContext)
  );
  const { isSportsBookAdvFilterEnabled } = useOtherSettings();

  useEffect(() => {
    if (!isSportsBookAdvFilterEnabled || !isLoggedIn) {
      return;
    }

    FETCH_ADV_FILTER({
      lang: language,
      partnerId,
      serviceId: MODE.PRE_MATCH
    });
  }, [isSportsBookAdvFilterEnabled, language, partnerId, isLoggedIn]);
};
