import { useEffect, useRef, useState } from 'react';
import { INormalizedGame } from '../../types';
import { GAME_IMAGE_DATA_ROLE } from '../Game/GameImage';

import gameImageStyles from '../Game/GameImage/index.module.css';

const IMAGE_POLL_INTERVAL_MS = 500;
const IMAGE_POLL_MAX_ATTEMPTS = 8;
const GAME_IMAGE_SELECTOR = `img[data-role="${GAME_IMAGE_DATA_ROLE}"]`;

export const useWaitForGamesImagesToBeLoaded = (
  gamesInCarousel: INormalizedGame[]
) => {
  const [isAllImagesLoaded, setIsAllImagesLoaded] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!gamesInCarousel.length) {
      return () => {};
    }

    let attempts = 0;
    let timerId: number | undefined;

    const checkImagesLoaded = () => {
      attempts++;

      const trackEl = trackRef.current;
      const images =
        trackEl?.querySelectorAll<HTMLImageElement>(GAME_IMAGE_SELECTOR);
      const expectedImagesCount = gamesInCarousel.length;

      const allClassed =
        !!images &&
        images.length === expectedImagesCount &&
        Array.from(images).every(
          (img) =>
            img.classList.contains(gameImageStyles.imgLoaded) ||
            img.classList.contains(gameImageStyles.imgLoadedError)
        );

      if (allClassed || attempts >= IMAGE_POLL_MAX_ATTEMPTS) {
        setIsAllImagesLoaded(true);
        window.clearInterval(timerId);
      }
    };

    timerId = window.setInterval(checkImagesLoaded, IMAGE_POLL_INTERVAL_MS);

    return () => {
      if (timerId) {
        window.clearInterval(timerId);
      }
    };
  }, [gamesInCarousel]);

  return { trackRef, isAllImagesLoaded, setIsAllImagesLoaded };
};
