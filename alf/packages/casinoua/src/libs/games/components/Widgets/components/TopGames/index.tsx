import { useMemo } from 'react';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useLoadCasinoFeed } from '@namespace/games';
import {
  useCategories,
  useWidgetGamesCategory
} from '@namespace/games/src/store';
import { IGamesConfig } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { TOP_TEN_GAME_WIDGET_MAX_LENGTH } from '../../../../constants';
import { GamesHeader } from '../../../GamesSection/GamesHeader';
import { TopGamesItem } from './TopGamesItem';

import styles from './index.module.css';

type TopGamesProps = {
  feedName: string;
  categoryName: string;
  config: IGamesConfig;
};

const TopGames = ({ feedName, categoryName, config }: TopGamesProps) => {
  const { t } = useI18n();
  const { casinoType } = config;
  useLoadCasinoFeed({
    feedNames: feedName,
    limit: 24
  });
  const categories = useCategories(feedName);

  const preparedCategories = useWidgetGamesCategory(categories);
  const [category] = categories.filter(({ id }) => id === categoryName);
  const { logoActive = '', title = '' } = category || {};
  const games = useMemo(() => {
    return preparedCategories
      .filter(({ id }) => id === categoryName)
      .flatMap(({ categoryGames }) =>
        categoryGames.slice(0, TOP_TEN_GAME_WIDGET_MAX_LENGTH)
      );
  }, [preparedCategories, categoryName]);

  if (!games.length) {
    return null;
  }

  return (
    <Box direction="column" align="center">
      <SwiperCarousel
        className={styles.carousel}
        headerComponent={
          <GamesHeader
            title={t(title)}
            withSliderArrow={true}
            logo={logoActive}
            isLogoRight={true}
            classNames={{ imagesRightClassName: styles.images }}
          />
        }
        navigation={{
          arrows: false
        }}
        autoPlay={false}
        animationDuration={200}
        spaceBetween={-15}
        slidesPerView={2.4}
        breakpoints={{
          0: { slidesPerView: 2.15, spaceBetween: -8 },
          400: { slidesPerView: 2.4, spaceBetween: -8 },
          500: { slidesPerView: 3.1, spaceBetween: -8 },
          600: { slidesPerView: 3.8, spaceBetween: -8 },
          700: { slidesPerView: 4.3, spaceBetween: -8 },
          768: { slidesPerView: 2.7 },
          900: { slidesPerView: 3.4 },
          1024: { slidesPerView: 2.6 },
          1100: { slidesPerView: 2.9 },
          1200: { slidesPerView: 3.3 },
          1300: { slidesPerView: 3.8 },
          1400: { slidesPerView: 4.1 },
          1500: { slidesPerView: 4.3 },
          1600: { slidesPerView: 4.8 },
          1700: { slidesPerView: 5.3 },
          1800: { slidesPerView: 5.8 }
        }}
        slideZIndexDecrease={TOP_TEN_GAME_WIDGET_MAX_LENGTH}
      >
        {games.map((game, index) => (
          <TopGamesItem
            key={game.gameId + index} // eslint-disable-line
            number={index + 1}
            game={game}
            casinoType={casinoType}
          />
        ))}
      </SwiperCarousel>
    </Box>
  );
};

export default TopGames;
