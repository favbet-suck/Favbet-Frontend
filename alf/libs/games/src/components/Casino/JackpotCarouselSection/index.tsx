import { useMemo, useState } from 'react';
import { Box } from '@alf/uikit';
import GamesSectionHeader from '../../../common/GamesSectionHeader';
import {
  usePrepareJackpotsCategories,
  useSectionDesktopHorizontalScroll
} from '../../../hooks';
import type { IGamesConfig } from '../../../types';
import { JackpotCarousel } from '../../Jackpot';

export const JackpotCarouselSection = ({
  preparedJackpots = [],
  rotationSpeed,
  config,
  isDesktopHorizontalScroll
}: {
  preparedJackpots?: Array<{ id: string | number }>;
  rotationSpeed?: number | string;
  config?: IGamesConfig;
  isDesktopHorizontalScroll?: boolean;
}) => {
  const [isHorizontalScrollDisabled, setIsHorizontalScrollDisabled] =
    useState(false);
  const { casinoType = 'casino' } = config ?? {};
  const allowedJackpotIdentifiers = useMemo(
    () => preparedJackpots.map((jackpot) => String(jackpot.id)),
    [preparedJackpots]
  );
  const preparedJackpotsCategories = usePrepareJackpotsCategories({
    allowedJackpotIdentifiers,
    gamesAmountInJackpotCard: 3
  });

  const isJackpotsDisplayed = Boolean(
    preparedJackpots.length >= 3 && preparedJackpotsCategories.length >= 3
  );

  const { sectionRef: jackpotsScrollableContainerRef, ...sliderButtonsProps } =
    useSectionDesktopHorizontalScroll({
      scrollAmountPx: 420,
      isLogicOn: !!isDesktopHorizontalScroll && isJackpotsDisplayed
    });

  if (!isJackpotsDisplayed) {
    return null;
  }

  return (
    <Box direction="column" data-role="jackpots-widget">
      <GamesSectionHeader
        title="web.games.widget.jackpots.slider"
        withSliderArrow={
          !isHorizontalScrollDisabled && !!isDesktopHorizontalScroll
        }
        {...sliderButtonsProps}
      />
      <JackpotCarousel
        preparedJackpotsCategories={preparedJackpotsCategories}
        rotationSpeed={rotationSpeed}
        casinoType={casinoType}
        ref={jackpotsScrollableContainerRef}
        setIsHorizontalScrollDisabled={setIsHorizontalScrollDisabled}
      />
    </Box>
  );
};
