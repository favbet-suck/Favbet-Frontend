import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { CasinoTypeUnion } from '@namespace/games/src/types';

export const useGetCasinoShowGameCategory = (casinoType: CasinoTypeUnion) => {
  const otherSettings = useOtherSettings();

  const casinoShowGameCategory = get(
    otherSettings,
    `casinoShowGameCategory.[${casinoType}]`,
    ''
  );

  return casinoShowGameCategory;
};
