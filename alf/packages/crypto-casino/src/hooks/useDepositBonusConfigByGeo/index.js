import { useOtherSettings } from '@namespace/cms';
import { useGetCountryId } from '@namespace/user/src/hooks/useGetCountryId';

const DEFAULT_COUNTRY_ID_VALUE = 'DEFAULT';

export const useDepositBonusConfigByGeo = () => {
  const countryId = useGetCountryId();

  const { depositBonusConfigByGeo: config = {} } = useOtherSettings();

  const currentCountryConfig =
    config[countryId] || config[DEFAULT_COUNTRY_ID_VALUE];

  return currentCountryConfig;
};
