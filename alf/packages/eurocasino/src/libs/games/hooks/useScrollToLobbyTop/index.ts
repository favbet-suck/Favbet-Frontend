import { useEffect } from 'react';
import { useDeviceStore } from '@namespace/device';
import { useGetIsLobbyPage, useGetURLFilters } from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { scrollToElement, usePrevious } from '@namespace/helpers';
import { useSearchParams } from '@namespace/router';

type UseScrollToLobbyTopProps = {
  casinoType: CasinoTypeUnion;
  ref: React.RefObject<HTMLElement | null>;
  sticky: boolean;
};

const useScrollToLobbyTop = ({
  casinoType,
  ref,
  sticky
}: UseScrollToLobbyTopProps) => {
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const { page } = useSearchParams();
  const prevSelectedCategory = usePrevious(selectedCategory);
  const prevSelectedProvider = usePrevious(selectedProvider);
  const isLobby = useGetIsLobbyPage(casinoType);
  const { isDesktop } = useDeviceStore();

  const formattedPage = page ? Number(page) : 1;

  useEffect(() => {
    // scroll to filter bar after a change of provider / category
    const scrollBottomPadding = isDesktop ? 0 : -8;
    const isCorrectSticky = isDesktop ? sticky : true; // ignore sticky on mobile, always scroll

    if (
      (selectedProvider ||
        selectedCategory ||
        (((!selectedCategory && prevSelectedCategory) ||
          (!selectedProvider && prevSelectedProvider)) &&
          isLobby)) &&
      isCorrectSticky &&
      ref?.current
    ) {
      scrollToElement(ref?.current, 'smooth', scrollBottomPadding, 200);
    }
  }, [selectedProvider, selectedCategory]);

  useEffect(() => {
    // scroll to filter bar after user selects same category/provider which was selected already
    if (
      formattedPage === 1 &&
      (selectedCategory === prevSelectedCategory ||
        selectedProvider === prevSelectedProvider) &&
      sticky &&
      ref?.current
    ) {
      scrollToElement(ref?.current, 'smooth', 0, 200);
    }
  }, [page]);
};

export default useScrollToLobbyTop;
