import { memo } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, BottomSheetPopup, Box } from '@alf/uikit';
import {
  CASINO_TYPE,
  useCategory,
  useGetFeedName,
  useGetGame,
  useGetLobbyCategoryGames,
  useGetLobbyPageUrl
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useAddSearchParams, useSearchParams } from '@namespace/router';
import { useGetCasinoShowGameCategory } from '../../hooks';
import { GameItem } from '../GameItem';
import { FavoriteButton } from '../GameItem/FavoriteButton';
import { GamesSection } from '../GamesSection';
import { PreviewPopupControls } from './PreviewPopupControls';

import styles from './index.module.css';

const casinoType = CASINO_TYPE.CASINO;

export const GamePreviewPopup = memo(({ games = null }) => {
  const { popupGamePreviewId } = useSearchParams();
  const game = useGetGame(popupGamePreviewId);
  const { t } = useI18n();

  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

  const addSearchParams = useAddSearchParams();

  const feedName = useGetFeedName(casinoType);
  const showGameCategoryId = useGetCasinoShowGameCategory(casinoType);

  const isShowPopup = Boolean(popupGamePreviewId);

  const handleClose = () => addSearchParams({ popupGamePreviewId: undefined });

  const category = useCategory(showGameCategoryId, feedName, casinoType);
  const categoryGames = useGetLobbyCategoryGames(
    showGameCategoryId,
    feedName,
    casinoType
  );

  const finalGames = games || categoryGames;

  if (!isShowPopup || !game) {
    return null;
  }

  return (
    <BottomSheetPopup isOpen={isShowPopup} onClose={handleClose}>
      <Box justify="between">
        <GameItem
          className={styles.gameItemWrapper}
          game={game}
          key={game?.gameId}
        />
        <Box
          className={styles.rightGameContent}
          padding="0 0 0 s"
          align="start"
          justify="between"
        >
          <Box padding="0 s 0 0">
            <FavoriteButton
              iconSize="l"
              game={game}
              casinoType={casinoType}
              className={styles.favoriteButton}
              serviceURL={lobbyPageUrl}
              redirectToPlay={true}
            />
          </Box>
          <Box className={styles.contentWrapper} direction="column" flex="1">
            <Box direction="column" padding="0 s 0 0">
              <AText
                component="h1"
                breed="B"
                size="l"
                color="txt_color_4"
                className={styles.name}
              >
                {game.gameName}
              </AText>
              <Box padding="xs 0 0 0">
                <AText breed="R" size="m" color="txt_color_4">
                  {game?.providerName}
                </AText>
              </Box>

              {game?.instaType && (
                <Box padding="xs 0 0 0">
                  <Box padding="0 xxs 0 0">
                    <AText size="m" color="txt_color_4">
                      {`${t('web.casino.instant.parameter.type')}:`}
                    </AText>
                  </Box>
                  <AText breed="B" size="m" color="txt_color_4">
                    {game?.instaType}
                  </AText>
                </Box>
              )}
              {game?.maxMultiplier && (
                <Box padding="xs 0 0 0">
                  <Box padding="0 xxs 0 0">
                    <AText size="m" color="txt_color_4">
                      {`${t('web.casino.instant.parameter.max_multiplier')}:`}
                    </AText>
                  </Box>
                  <AText breed="B" size="m" color="txt_color_4">
                    {game?.maxMultiplier}
                  </AText>
                </Box>
              )}
              {game?.gameRTP && (
                <Box padding="xs 0 0 0">
                  <Box padding="0 xxs 0 0">
                    <AText size="m" color="txt_color_4">
                      {`${t('web.casino.instant.parameter.rtp')}:`}
                    </AText>
                  </Box>
                  <AText breed="B" size="m" color="txt_color_4">
                    {game?.gameRTP}
                  </AText>
                </Box>
              )}
            </Box>

            <PreviewPopupControls casinoType={casinoType} game={game} />
          </Box>
          <Box onClick={handleClose}>
            <Icon size="m" color="txt_color_2" name="icons/general/close" />
          </Box>
        </Box>
      </Box>
      {!isEmpty(finalGames) && (
        <GamesSection
          title={t(category?.title)}
          sliderContainerClassName={styles.sliderContainer}
          games={finalGames}
          viewAll={null}
          isNeedSlider={true}
          displayedItemsCount={12}
        />
      )}
    </BottomSheetPopup>
  );
});
