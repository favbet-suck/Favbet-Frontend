import { useComponentConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { MobileSearchPage } from '../MobileSearchPage';

export const CasinoGamesSearch = () => {
  const { isDesktop } = useDeviceStore();
  const config = useComponentConfig();
  const { casinoType } = config;

  // For now, we only support mobile search page
  // Desktop search should use the SearchPopup modal
  if (isDesktop) {
    return null;
  }

  return <MobileSearchPage casinoType={casinoType} config={config} />;
};
