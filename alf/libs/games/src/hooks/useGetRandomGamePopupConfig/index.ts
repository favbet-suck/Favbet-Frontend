import { useOtherSettings } from '@namespace/cms';
import { CasinoTypeUnion } from '../../types';

export const useGetRandomGamePopupConfig = () => {
  const {
    randomGamePopupConfig
  }: {
    randomGamePopupConfig?: {
      isEnabled?: boolean;
      allowedCasinoTypes?: CasinoTypeUnion[];
      autoShowPopupAfterInactiveSeconds?: number;
      withIdle?: boolean;
    };
  } = useOtherSettings();

  return randomGamePopupConfig;
};
