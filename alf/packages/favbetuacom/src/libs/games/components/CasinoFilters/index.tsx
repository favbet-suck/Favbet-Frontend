import { forwardRef } from 'react';
import { useDeviceStore } from '@namespace/device';
import DesktopFilters from './DesktopFilters';
import MobileFilters from './MobileFilters';
import { CasinoFiltersProps } from './types';

export const CasinoFilters = forwardRef<HTMLDivElement, CasinoFiltersProps>(
  (
    {
      categories,
      onSearch,
      config,
      providersIds,
      lobbyPageUrl,
      casinoType,
      sticky
    },
    ref
  ) => {
    const { isDesktop } = useDeviceStore();

    if (isDesktop) {
      return (
        <DesktopFilters
          categories={categories}
          onSearch={onSearch}
          config={config}
          providersIds={providersIds}
          lobbyPageUrl={lobbyPageUrl}
          casinoType={casinoType}
        />
      );
    }

    return (
      <MobileFilters
        ref={ref}
        config={config}
        casinoType={casinoType}
        sticky={sticky}
        providersIds={providersIds}
      />
    );
  }
);
