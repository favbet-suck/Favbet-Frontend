import { Dispatch, RefObject, SetStateAction, useCallback } from 'react';
import { useDeviceStore } from '@namespace/device';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { Content } from './components/Content';

export const CasinoSearch = ({
  onClose,
  searchQuery,
  config,
  providers,
  categories,
  setProviders,
  setCategories,
  isSearchModal,
  scrollContainerRef
}: {
  onClose: () => void;
  searchQuery: string;
  config: { casinoType: CasinoTypeUnion };
  providers: string[];
  categories: string[];
  setProviders: Dispatch<SetStateAction<string[]>>;
  setCategories: Dispatch<SetStateAction<string[]>>;
  isSearchModal?: boolean;
  scrollContainerRef?: RefObject<HTMLDivElement | null>;
}) => {
  const { isDesktop } = useDeviceStore();

  const onGameClick = useCallback(() => {
    if (isDesktop) {
      onClose();
    }
  }, [isDesktop, onClose]);

  return (
    <Content
      config={config}
      onGameClick={onGameClick}
      searchQuery={searchQuery}
      providers={providers}
      categories={categories}
      setProviders={setProviders}
      setCategories={setCategories}
      isSearchModal={isSearchModal}
      scrollContainerRef={scrollContainerRef}
    />
  );
};
