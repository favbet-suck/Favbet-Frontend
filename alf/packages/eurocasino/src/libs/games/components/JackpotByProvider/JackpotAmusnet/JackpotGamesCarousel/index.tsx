import { Box, SwiperCarousel } from '@alf/uikit';
import { CasinoTypeUnion, INormalizedGame } from '@namespace/games/src/types';
import { JackpotGamesItem } from '../JackpotGamesItem';

import styles from './index.module.css';

type JackpotGamesCarouselProps = {
  games?: INormalizedGame[];
  casinoType: CasinoTypeUnion;
  setIsMove?: (isMoving: boolean) => void;
};

export const JackpotGamesCarousel = ({
  games = [],
  casinoType,
  setIsMove
}: JackpotGamesCarouselProps) => {
  if (!games.length) {
    return null;
  }

  return (
    <Box className={styles.wrapper}>
      <SwiperCarousel
        navigation={{
          arrows: false
        }}
        className={styles.carousel}
        rotationInterval={3}
        autoPlay={true}
        circular={true}
        animationDuration={200}
        pauseRotationOnFocus={true}
        setIsMove={setIsMove}
        slidesPerView="auto"
        spaceBetween={8}
      >
        {games.map((game) => (
          <JackpotGamesItem
            key={game.gameId}
            game={game}
            casinoType={casinoType}
          />
        ))}
      </SwiperCarousel>
    </Box>
  );
};
