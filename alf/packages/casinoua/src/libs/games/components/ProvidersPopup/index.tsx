import { useRef } from 'react';
import { useOnClickOutside } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useFixScroll } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  useGetFeedName,
  useGetProvidersIds,
  useGetURLFilters
} from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import GamesProviders from './GamesProviders';
import { ProviderDropDown } from './ProviderDropDown';
import { ComingSoonProviders } from './types';

import styles from './index.module.css';

type ProvidersPopupProps = {
  onClose: () => void;
  isOpen: boolean;
  casinoType: CasinoTypeUnion;
  showProvidersTags: boolean;
  showProviders: boolean;
};

export const ProvidersPopup = ({
  onClose,
  isOpen,
  casinoType,
  showProvidersTags,
  showProviders
}: ProvidersPopupProps) => {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isDesktop } = useDeviceStore();
  const feedName = useGetFeedName(casinoType);
  const [selectedProvider] = useGetURLFilters(casinoType);
  const providersIds = useGetProvidersIds(feedName) || [];
  const {
    casinoComingSoonProviders = {}
  }: { casinoComingSoonProviders: ComingSoonProviders } = useOtherSettings();

  useFixScroll('providerFilterDropdown', bodyRef, Boolean(isOpen));

  useOnClickOutside(() => {
    if (isDesktop) {
      onClose();
    }
  }, containerRef);

  if (!isOpen || !showProviders) {
    return null;
  }

  const comingSoonProviders = casinoComingSoonProviders[casinoType];

  return (
    <>
      <div className={styles.overlay} />
      <div ref={containerRef}>
        <ProviderDropDown ref={bodyRef} onClose={onClose}>
          <GamesProviders
            providersIds={providersIds}
            comingSoonProviders={comingSoonProviders}
            casinoType={casinoType}
            selectedProvider={selectedProvider}
            onClose={onClose}
            showProvidersTags={showProvidersTags}
            feedName={feedName}
          />
        </ProviderDropDown>
      </div>
    </>
  );
};
