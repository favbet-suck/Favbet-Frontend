import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { Meta } from '@namespace/common';
import {
  useCategory,
  useGetFeedCategoryGames,
  useGetFeedName,
  useGetLobbyPageUrl,
  useProvider
} from '@namespace/games';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useBettingCurrency } from '@namespace/user/src/store';
import { useGetCasinoShowGameCategory } from '../../../../hooks';
import { GameItem } from '../../../GameItem';
import { FavoriteButton } from '../../../GameItem/FavoriteButton';
import { GamesSection } from '../../../GamesSection';
import { ProvidersBatchCarousel } from '../../../Widgets';
import { GamesFromProvider } from '../../CasinoPlay/GamesFromProvider';
import { PlayHeader } from '../../CasinoPlay/PlayHeader';
import { PreviewPopupControls } from '../PreviewPopupControls';

import styles from './index.module.css';

export const GameInfo = ({ game, casinoType, config }) => {
  const { t } = useI18n();

  const bettingCurrency = useBettingCurrency();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

  const feedName = useGetFeedName(casinoType);
  const { providerName } = useProvider(game?.provider);
  const showGameCategoryId = useGetCasinoShowGameCategory(casinoType);
  const category = useCategory(showGameCategoryId, feedName);
  const categoryGames = useGetFeedCategoryGames(showGameCategoryId, feedName);
  const metaParams = [game.gameName, providerName];
  const { areProviderGamesShownOnShowGamePage } = useOtherSettings();

  return (
    <Box direction="column" data-role="game-info-wrapper">
      <Meta replacers={metaParams} isWithOgElements={true} />
      <PlayHeader
        casinoType={casinoType}
        game={game}
        serviceURL={lobbyPageUrl}
        hideControls={true}
      />
      <Box gap="m" className={styles.gameInfoWrapper}>
        <GameItem
          className={styles.gameItemWrapper}
          classNames={{
            wrapperClassName: styles.gameImageWrapper
          }}
          game={game}
          isNonInteractive={true}
          key={game?.gameId}
          hideNameOnPlaceholder={true}
        />
        <Box direction="column" flex="1">
          <Box direction="column" padding="0 0 s 0" flex="1">
            <Box justify="between" align="center" gap="s">
              <AText
                component="p"
                breed="B"
                size="l"
                color="txt_color_4"
                className={styles.name}
              >
                {game.gameName}
              </AText>
              <FavoriteButton
                iconSize="l"
                game={game}
                casinoType={casinoType}
                className={styles.favoriteButton}
                serviceURL={lobbyPageUrl}
                redirectToPlay={true}
              />
            </Box>
            <Box padding="xs 0 0 0">
              <AText
                component={LocalizedLink}
                color="txt_link"
                transform="uppercase"
                to={`${lobbyPageUrl}/${game?.provider}/all`}
                className={styles.providerName}
              >
                {game?.providerName}
              </AText>
            </Box>
            <Box className={styles.bettingCurrency}>
              <AText size="xs" color="txt_color_3">
                {`${t('web.games.balanceDisplayedIn')} ${bettingCurrency}`}
              </AText>
            </Box>
          </Box>
          <Box className={styles.controlsWrapper}>
            <PreviewPopupControls
              casinoType={casinoType}
              game={game}
              buttonSize="m"
              className={styles.controls}
            />
          </Box>
        </Box>
      </Box>

      {areProviderGamesShownOnShowGamePage && (
        // We need this key because GamesFromProvider must fully remount when game changes.
        <GamesFromProvider
          key={game.id}
          game={game}
          casinoType={casinoType}
          config={config}
        />
      )}
      {!isEmpty(categoryGames) && (
        <GamesSection
          config={config}
          title={t(category?.title)}
          sliderContainerClassName={styles.sliderContainer}
          games={categoryGames}
          viewAll={null}
          isNeedSlider={true}
          isPlayGamesSectionView={true}
          categoryName={t(category?.title)}
          sectionName={showGameCategoryId}
          displayedItemsCount={12}
        />
      )}
      <ProvidersBatchCarousel config={{ casinoType }} />
    </Box>
  );
};
