import { useMemo } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { CONTROL_MODE_TYPES } from '../../../../constants';
import { useGameControls, useGetGameTagsConfig } from '../../../../hooks';
import {
  useExcludedActiveBonusGamesList,
  useGetLiveRtpCategory
} from '../../../../store';
import FavoriteButton from '../../../FavoriteButton';
import GameImage from '../../../Game/GameImage';
import GameTags from '../../../Game/GameTags';
import { LiveRtpInfo } from '../../../Game/LiveRtpInfo';
import { GameInfoWithControlsProps } from '../types';

import styles from './index.module.css';

const GameInfoWithControls = ({
  game,
  handleClose,
  casinoType,
  lobbyPageUrl,
  showTags,
  onGameLaunch
}: GameInfoWithControlsProps) => {
  const { hasDemoSupport } = game;
  const { t } = useI18n();

  const logAmplitude = useLogAmplitude();
  const gameTagsConfig = useGetGameTagsConfig();
  const isLoggedIn = useIsLoggedIn();

  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

  const isWagerInfoShow = useMemo(
    () => isLoggedIn && !!excludedBonusGamesList,
    [isLoggedIn, excludedBonusGamesList]
  );

  const liveRtpCategory = useGetLiveRtpCategory();
  const liveRtpInfo = liveRtpCategory?.data?.[+game.launchGameId];

  const isGameWagerExcluded = useMemo(
    () =>
      isWagerInfoShow && excludedBonusGamesList?.includes(+game.launchGameId),
    [isWagerInfoShow, excludedBonusGamesList, game.launchGameId]
  );

  const { handleRealPlayClick, handleDemoPlayClick } = useGameControls({
    serviceURL: lobbyPageUrl,
    game,
    casinoType,
    controlsMode: CONTROL_MODE_TYPES.LAUNCH,
    categoryName: 'popupGamePreview',
    onGameClick: onGameLaunch
  });

  const onRealPlayClick = () => {
    handleRealPlayClick();
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_SHOW_GAME_POPUP,
      attributes: {
        action: 'real'
      }
    });
  };

  const onDemoPlayClick = () => {
    handleDemoPlayClick();
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_SHOW_GAME_POPUP,
      attributes: {
        action: 'demo'
      }
    });
  };

  const trackFavoriteButtonAmplitudeEvent = (isFavorite: boolean) => {
    if (!isFavorite) {
      logAmplitude({
        actionName: LOG_ACTIONS.CASINO_SHOW_GAME_POPUP,
        attributes: {
          action: 'favourites'
        }
      });
    }
  };

  return (
    <Box direction="column" gap="m">
      <Box gap="m">
        <Box
          className={styles.gameImageBox}
          data-role="game-preview-popup-image-box"
        >
          <GameImage game={game} className={styles.gameImage} />
          {showTags && (
            <GameTags tags={game.tags.slice(0, 1)} gameTags={gameTagsConfig} />
          )}
          {liveRtpInfo && <LiveRtpInfo liveRtpInfo={liveRtpInfo} />}
        </Box>
        <Box
          direction="column"
          flex="1"
          className={styles.textTruncate}
          gap="s"
        >
          <Box justify="between" gap="s">
            <Box direction="column" gap="xs" className={styles.textTruncate}>
              <AText
                size="l"
                breed="BU"
                color="txt_color_1"
                overflow="ellipsis"
                breakWord="keep-all"
                data-role="game-preview-popup-game-name"
              >
                {game.gameName}
              </AText>
              <AText
                size="m"
                breed="BU"
                color="txt_color_2"
                data-role="game-preview-popup-provider-name"
              >
                {game.providerName}
              </AText>
            </Box>

            <Box data-role="show-game-modal-close-button">
              <Icon
                size="s"
                color="btn_close_dark_color"
                name="icons/general/action/close"
                onClick={handleClose}
                data-role="game-preview-popup-close-button"
              />
            </Box>
          </Box>

          <Box justify="between" className={styles.actionButtons}>
            <Box gap="xs" className={styles.demoFavoriteButtons}>
              {hasDemoSupport && (
                <Button
                  actionType="color3"
                  intent="secondary"
                  onClick={onDemoPlayClick}
                  size="l"
                  data-role="game-preview-popup-demo-button"
                >
                  <AText size="s" breed="BU" color="btn_secondary_color_3">
                    {t('games.demo')}
                  </AText>
                </Button>
              )}
              <FavoriteButton
                casinoType={casinoType}
                game={game}
                redirectToPlay={true}
                serviceURL={lobbyPageUrl || ''}
                label={t('games.favourites')}
                buttonSize="l"
                className={styles.favoriteButton}
                buttonIntent="secondary"
                iconSize="s"
                labelSize="s"
                labelColor="btn_secondary_color_3"
                buttonActionType="color3"
                labelClassName={styles.favoriteButtonLabel}
                categoryName="popupGamePreview"
                onClick={trackFavoriteButtonAmplitudeEvent}
              />
            </Box>
          </Box>
          <Box justify="center">
            <Button
              size="l"
              fullWidth={true}
              actionType="color2"
              intent="primary"
              onClick={onRealPlayClick}
              className={styles.realPlayButton}
              data-role="game-preview-popup-real-play-button"
            >
              {t('web.game_header.button.play')}
            </Button>
          </Box>
        </Box>
      </Box>
      {isWagerInfoShow && (
        <AText breed="B" size="s" color="txt_color_1" align="center">
          {t(`web.games.${isGameWagerExcluded ? t('nowager') : t('iswager')}`)}
        </AText>
      )}
    </Box>
  );
};

export default GameInfoWithControls;
