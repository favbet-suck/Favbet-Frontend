import React from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import Controls from '../../Controls';
import FavoriteButton from '../../FavoriteButton';
import { IGameContentProps } from './types';
import { WagerInfo } from './WagerInfo';
import { WideGameInfo } from './WideGameInfo';

import styles from './index.module.css';

const GameContent: React.FC<IGameContentProps> = ({
  game,
  controls,
  className = '',
  isDesktop,
  showGameContent,
  casinoType,
  onGameClick,
  gameIndex,
  isWideGame,
  isGameWagerExcluded,
  isWagerInfoShow,
  sectionName,
  categoryName,
  classNames = {},
  additionalLogActionAttributes,
  isGameCardMinimised,
  areGamesControlsHidden
}) => {
  const {
    serviceName,
    serviceURL,
    hasFavoriteButton,
    backTo,
    isMobileAppRedirect,
    isNativeApp
  } = controls;
  const {
    wideGameInfoDesktopWrapper,
    controlsDesktopWrapper,
    wideWagerDesktopWrapper
  } = classNames;

  if (isDesktop) {
    return (
      <Box
        className={clsx([
          styles.content,
          isWideGame && styles.wideGameContent,
          className
        ])}
        data-role="game-content"
      >
        {isWideGame && (
          <WideGameInfo
            className={clsx([
              styles.wideGameInfoWrapper,
              wideGameInfoDesktopWrapper
            ])}
            game={game}
            isGameCardMinimised={isGameCardMinimised}
            WagerInfo={
              <>
                {isWagerInfoShow && (
                  <WagerInfo
                    isGameWagerExcluded={isGameWagerExcluded}
                    className={clsx([
                      styles.wideCardWagerInfo,
                      isGameCardMinimised && styles.wagerMinimised
                    ])}
                    isGameCardMinimised={isGameCardMinimised}
                  />
                )}
              </>
            }
          />
        )}
        {!areGamesControlsHidden && (
          <Controls
            casinoType={casinoType}
            serviceName={serviceName}
            serviceURL={serviceURL}
            backTo={backTo}
            isMobileAppRedirect={isMobileAppRedirect}
            isNativeApp={isNativeApp}
            game={game}
            onGameClick={onGameClick}
            gameIndex={gameIndex}
            sectionName={sectionName}
            categoryName={categoryName}
            className={clsx([
              isWideGame ? styles.wideGameControls : styles.controls,
              controlsDesktopWrapper
            ])}
            classNames={{
              control: styles.control
            }}
            additionalLogActionAttributes={additionalLogActionAttributes}
          />
        )}
        {isWagerInfoShow && !isWideGame && (
          <WagerInfo
            isGameWagerExcluded={isGameWagerExcluded}
            className={clsx([
              wideWagerDesktopWrapper,
              styles.wager,
              isGameCardMinimised && styles.wagerMinimised
            ])}
            isGameCardMinimised={isGameCardMinimised}
          />
        )}
      </Box>
    );
  }

  if (!isDesktop && showGameContent) {
    return (
      <Box
        className={clsx([
          styles.content,
          isWideGame && styles.wideGameContent,
          className
        ])}
        data-role="game-content"
      >
        <Box
          className={styles.mobileInfoWrapper}
          data-role="game-content-info-wrapper"
        >
          {hasFavoriteButton && (
            <Box
              className={styles.favoriteBtnWrapper}
              onClick={(e: React.MouseEvent<HTMLDivElement>) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              data-role="game-content-favorite-button-wrapper"
            >
              <FavoriteButton
                casinoType={casinoType}
                game={game}
                redirectToPlay={isDesktop}
                serviceURL={serviceURL || ''}
                redirectToPreview={!isDesktop}
                categoryName={categoryName}
                sectionName={sectionName}
              />
            </Box>
          )}
        </Box>
        {isWideGame && (
          <WideGameInfo
            className={styles.wideGameInfoWrapper}
            game={game}
            isGameCardMinimised={isGameCardMinimised}
            WagerInfo={
              <>
                {isWagerInfoShow && (
                  <WagerInfo
                    isGameWagerExcluded={isGameWagerExcluded}
                    className={clsx([
                      styles.wideCardWagerInfo,
                      isGameCardMinimised && styles.wagerMinimised
                    ])}
                    isGameCardMinimised={isGameCardMinimised}
                  />
                )}
              </>
            }
          />
        )}
        {!areGamesControlsHidden && (
          <Controls
            casinoType={casinoType}
            serviceName={serviceName}
            serviceURL={serviceURL}
            onGameClick={onGameClick}
            backTo={backTo}
            isMobileAppRedirect={isMobileAppRedirect}
            isNativeApp={isNativeApp}
            game={game}
            gameIndex={gameIndex}
            sectionName={sectionName}
            categoryName={categoryName}
            classNames={{
              wrapper: isWideGame
                ? styles.wideGameControls
                : clsx([
                    styles.controls,
                    isGameCardMinimised && styles.controlsMinimised
                  ]),
              control: clsx([
                styles.control,
                isGameCardMinimised && styles.controlMinimised
              ])
            }}
            additionalLogActionAttributes={additionalLogActionAttributes}
          />
        )}
        {isWagerInfoShow && !isWideGame && (
          <WagerInfo
            isGameWagerExcluded={isGameWagerExcluded}
            className={clsx([
              styles.wager,
              isGameCardMinimised && styles.wagerMinimised
            ])}
            isGameCardMinimised={isGameCardMinimised}
          />
        )}
      </Box>
    );
  }
  return null;
};

export default GameContent;
