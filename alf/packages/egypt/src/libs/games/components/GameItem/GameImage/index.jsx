import { useCallback, useState } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { useComponentConfig, useOtherSettings } from '@namespace/cms';
import {
  DEFAULT_JACKPOT_CODE,
  getProviderJackpotIdentifier,
  useGetGameJackpot,
  useProvider
} from '@namespace/games';
import { useLiteMode } from '@namespace/lite-mode';
import { CasinoSkelet } from './CasinoSkelet';
import { ConditionallyLoadedImage } from './ConditionallyLoadedImage';
import GameJackpot from './GameJackpot';
import { Placeholder } from './Placeholder';

import styles from './index.module.css';

const LITE_MODE_SIZES_RANGE = '128-384';

export const GameImage = ({ game, onImageLoad = noop, className }) => {
  const {
    name,
    image,
    providerId,
    jackpotCode = DEFAULT_JACKPOT_CODE,
    isPlaceholder = false
  } = game;

  const { gameImageConfig = {} } = useOtherSettings();
  const { liteModeSizesRange = LITE_MODE_SIZES_RANGE } = gameImageConfig;

  const { showJackpotTickers } = useComponentConfig();

  const provider = useProvider(providerId);

  const liteMode = useLiteMode();

  const [isImageLoadingEnded, setIsImageLoadingEnded] = useState(false);
  const [isImageLoadingError, setIsImageLoadingError] = useState(false);
  const [isImageSuccessfullyLoaded, setIsImageSuccessfullyLoaded] =
    useState(false);

  const gameJackpot = useGetGameJackpot(
    getProviderJackpotIdentifier(provider.serviceId, jackpotCode)
  );

  const handleEndImageLoading = () => {
    setIsImageLoadingEnded(true);
  };

  const handleLoad = useCallback(
    (e) => {
      handleEndImageLoading();
      const width = e.target.naturalWidth;
      const height = e.target.naturalHeight;

      if (width > 100 && height > 100) {
        onImageLoad(true);
        setIsImageSuccessfullyLoaded(true);
      }
    },
    [onImageLoad]
  );

  const handleError = () => {
    setIsImageLoadingError(true);
  };

  return (
    <div className={clsx([styles.wrapper, className])}>
      {isImageLoadingError && !isPlaceholder ? (
        <Placeholder name={name} isLoaded={isImageSuccessfullyLoaded} />
      ) : (
        <>
          {!isPlaceholder && (
            <ConditionallyLoadedImage
              FallbackComponent={
                <Placeholder
                  name={name}
                  isLoaded={isImageSuccessfullyLoaded}
                  onLoad={handleEndImageLoading}
                />
              }
              onLoad={handleLoad}
              onError={handleError}
              src={image}
              alt={name}
              width="100%"
              height="100%"
              srcSetUnitsType="w"
              className={clsx([
                styles.lazyLoadImg,
                {
                  [styles.show]: isImageLoadingEnded,
                  [styles.hide]: !isImageLoadingEnded
                }
              ])}
              {...(liteMode && {
                sizes: '(max-width: 768px) 50vw, 25vw',
                sizesRange: liteModeSizesRange
              })}
            />
          )}
          <CasinoSkelet
            className={isImageLoadingEnded ? styles.hide : styles.show}
          />
        </>
      )}
      {showJackpotTickers && gameJackpot != null && (
        <GameJackpot gameJackpot={gameJackpot} />
      )}
    </div>
  );
};
