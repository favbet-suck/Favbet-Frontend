import { useMemo } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { CASINO_TYPE, FAVORITE_CATEGORY } from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { GamesHeader } from '../GamesSection/GamesHeader';

import styles from './index.module.css';

const NotFoundFavorites = ({ casinoType }: { casinoType: CasinoTypeUnion }) => {
  const { t } = useI18n();
  const { title } = FAVORITE_CATEGORY;
  const { games, casinoLive, instantGames } = useGeneralRoutes();

  const casinoTypeToLinkMap = useMemo(
    () => ({
      [CASINO_TYPE.CASINO]: games,
      [CASINO_TYPE.CASINO_LIVE]: casinoLive,
      [CASINO_TYPE.INSTANT_GAMES]: instantGames
    }),
    [games, casinoLive, instantGames]
  ) as Record<CasinoTypeUnion, string>;

  const link = casinoTypeToLinkMap[casinoType];

  return (
    <Box direction="column" bottom="ms" justify="between" flex="1">
      <GamesHeader title={title} />
      <Box direction="column" align="center" flex="1" gap="lg" justify="center">
        <Box className={styles.cardImage} />
        <Box direction="column">
          <Box className={styles.textInfo} direction="column" align="center">
            <AText size="xl" breed="BU" align="center">
              {t('web.games.favorites.nogame.1')}
            </AText>
            <AText align="center">{t('web.games.favorites.nogame.2')}</AText>
          </Box>
        </Box>
        <Box justify="center">
          <LocalizedLink to={link}>
            <Button intent="tertiary" actionType="color1" size="xl">
              <AText breed="BU" size="m" align="center">
                {t('web.games.favorites.findGame')}
              </AText>
            </Button>
          </LocalizedLink>
        </Box>
      </Box>
    </Box>
  );
};

export default NotFoundFavorites;
