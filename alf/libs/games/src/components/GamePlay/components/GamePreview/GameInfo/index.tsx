import { useMemo, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { Meta, ResponsiveImage } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';
import { useSearchParams } from '@namespace/router';
import { useGetImage } from '@namespace/themes';
import { useIsFreeToPlayUser } from '@namespace/user/src/store';
import Controls from '../../../../../common/Controls';
import FavoriteButton from '../../../../../common/FavoriteButton';
import {
  useCasinoSettings,
  useGetGameGoBack,
  useGetLobbyPageUrl
} from '../../../../../hooks';
import { useProvider } from '../../../../../store';
import type {
  CasinoTypeUnion,
  INormalizedGame,
  OnGameClick
} from '../../../../../types';
import { UnavailablePlay } from '../../CasinoPlay/components/UnavailablePlay';

import styles from './index.module.css';

type Props = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  gameImage?: string;
  gamePageGameImage?: string;
};

const GameInfo = ({
  game,
  casinoType,
  gameImage,
  gamePageGameImage
}: Props) => {
  const {
    isHidePlayButtonsOnShowGamePageForUnverifiedUser = false
  }: { isHidePlayButtonsOnShowGamePageForUnverifiedUser?: boolean } =
    useOtherSettings() || {};
  const isFreeToPlayUser = useIsFreeToPlayUser();

  const [isDisplayUnavailableScreen, setIsDisplayUnavailableScreen] = useState(
    !isFreeToPlayUser && isHidePlayButtonsOnShowGamePageForUnverifiedUser
  );

  const { isUnavailableToPlay } = useSearchParams();
  const actualIsDisplayUnavailableScreen =
    isDisplayUnavailableScreen || Boolean(isUnavailableToPlay);
  const { isDesktop } = useDeviceStore();
  const { gameName, description, provider } = game;
  const { providerName } = useProvider(provider);
  const { serviceName } = useCasinoSettings(casinoType);
  const controls = {
    serviceName,
    hasFavoriteButton: true
  };

  const areControlsHidden =
    !isFreeToPlayUser && isHidePlayButtonsOnShowGamePageForUnverifiedUser;

  const getImg = useGetImage();

  const placeholderImage = `/images/casino/common/${getImg(
    'gamePic',
    'gamePicDark'
  )}.svg`; // pretty much the same logic is in GameImage
  const orderedGameImages = useMemo(
    () => [gamePageGameImage, gameImage, placeholderImage].filter(Boolean),
    [gamePageGameImage, gameImage, placeholderImage]
  );
  const [gameImageIndex, setActualGameImageIndex] = useState(0);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

  const goBack = useGetGameGoBack(lobbyPageUrl);

  const onGameClick = (data: Parameters<OnGameClick>[0]) => {
    logAction(LOG_ACTIONS.OPEN_CASINO_GAME, {
      ...data,
      casinoCategory: 'game_preview'
    });
  };

  const favoriteButton = (
    <FavoriteButton
      casinoType={casinoType}
      game={game}
      className={styles.favoriteButton}
      serviceURL={lobbyPageUrl}
      redirectToPreview={!isDesktop}
    />
  );

  const metaParams = [gameName, providerName];

  const handleImgLoadError = () => {
    setActualGameImageIndex((currentIndex) => currentIndex + 1);
  };

  const handleImgLoad: React.ReactEventHandler<HTMLImageElement> = (e) => {
    const target = e.target as HTMLImageElement | null;
    const width = target?.naturalWidth;
    const height = target?.naturalHeight;

    // there some cases when loaded gamePageGameImage on CMS side has height/width ration.
    // so for now decided to replace it with gameImage until correct gamePageGameImage loaded into CMS
    if (
      orderedGameImages[gameImageIndex] === gamePageGameImage &&
      width !== height
    ) {
      setActualGameImageIndex((currentIndex) => currentIndex + 1);
    }
  };

  return (
    <Box
      direction="column"
      className={styles.wrapper}
      data-role="game-info-wrapper"
    >
      <Meta replacers={metaParams} isWithOgElements={true} />
      <Box
        direction="column"
        align="center"
        justify="between"
        padding="s"
        className={styles.header}
        data-role="game-info-header"
      >
        <Box
          align="center"
          className={styles.headerLeft}
          data-role="game-info-header"
        >
          <Icon
            name="icons/general/nav/back"
            color="txt_color_3"
            size="l"
            onClick={goBack}
            data-role="game-info-back-icon"
          />
          {isDesktop && favoriteButton}
          <AText
            breed="BU"
            size="l"
            className={styles.name}
            data-role="game-info-game-name"
          >
            {gameName}
          </AText>
          {!isDesktop && favoriteButton}
        </Box>
      </Box>
      {actualIsDisplayUnavailableScreen ? (
        <div
          className={styles.unavailablePlayContainer}
          data-role="game-info-unavailable-play-container"
        >
          <UnavailablePlay />
        </div>
      ) : (
        <ResponsiveImage
          srcSetUnitsType="w"
          sizes="400px"
          sizesRange="384-1200"
          src={orderedGameImages[gameImageIndex]}
          onError={handleImgLoadError}
          onLoad={handleImgLoad}
          alt={gameName}
          className={styles.image}
          data-role="game-info-image"
          key={`gameImageIndex-${gameImageIndex}`} // need to change key so onError/onLoad could be fired after new img load attempt
        />
      )}
      {!isDesktop && !areControlsHidden && (
        <Controls
          game={game}
          casinoType={casinoType}
          onGameClick={onGameClick}
          classNames={{
            wrapper: styles.controls,
            control: styles.control
          }}
          setIsDisplayUnavailableScreen={setIsDisplayUnavailableScreen}
          serviceName={controls.serviceName}
          isGamesInfoPage={true}
        />
      )}
      {description && (
        <AText
          size="m"
          className={styles.description}
          data-role="game-info-description"
        >
          {description}
        </AText>
      )}
    </Box>
  );
};

export default GameInfo;
