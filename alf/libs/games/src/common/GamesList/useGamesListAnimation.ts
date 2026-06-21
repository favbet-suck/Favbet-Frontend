import React, { ForwardedRef, useMemo } from 'react';
import { useGetPlatform } from '@namespace/device';
import { useGameCardsAnimation, useIsSectionVisible } from '../../hooks';
import { INormalizedGame } from '../../types';

// fix after device context is in ts
export const useGamesListAnimation = ({
  gamesList,
  sectionRef,
  showAnimation
}: {
  gamesList: INormalizedGame[];
  showAnimation?: boolean;
  sectionRef: ForwardedRef<HTMLDivElement> | React.RefObject<HTMLDivElement>;
}) => {
  const platform: string = useGetPlatform();

  const gameIdsWithAnimationImage = useMemo(
    () =>
      gamesList
        .filter((game) => game.animatedImage)
        .map(({ gameId }) => gameId),
    [gamesList, platform]
  );

  const shouldGameAnimationLogicBeActive =
    gameIdsWithAnimationImage.length && showAnimation;

  const { isVisible: isSectionVisibleInViewport } = useIsSectionVisible(
    0.1,
    sectionRef
  );

  const currentAnimatedGameId = useGameCardsAnimation(
    gameIdsWithAnimationImage,
    isSectionVisibleInViewport
  );
  return {
    currentAnimatedGameId,
    shouldGameAnimationLogicBeActive,
    sectionRef
  };
};
