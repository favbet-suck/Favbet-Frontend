import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';

export const useGetCasinoShowGameCategory = (casinoType) => {
  const otherSettings = useOtherSettings();

  const casinoShowGameCategory = get(
    otherSettings,
    `casinoShowGameCategory.[${casinoType}]`,
    {}
  );

  return casinoShowGameCategory;
};
