import { AText, Box } from '@alf/uikit';
import { useGetGameGoBack } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useLiteMode } from '@namespace/lite-mode';
import { FavoriteButton } from '../../../GameItem/FavoriteButton';
import ModeSwitcher from './components/ModeSwitcher';

import styles from './index.module.css';

export const PlayHeader = ({
  game,
  serviceURL,
  casinoType,
  playMode,
  setPlayMode
}) => {
  const { t } = useI18n();

  const { name, hasDemoSupport } = game;

  const goBack = useGetGameGoBack(serviceURL, undefined, false);
  const liteMode = useLiteMode();
  return (
    <Box align="center" justify="between" className={styles.header} gap="ms">
      <Box align="center">
        <Icon
          name="icons/general/nav/left"
          color="txt_color_1"
          size="s"
          className={styles.backButton}
          onClick={goBack}
        />
        <AText
          component="h1"
          breed="B"
          size="xl"
          color="txt_color_1"
          className={styles.name}
        >
          {name}
        </AText>
      </Box>
      <Box align="center" gap="ms">
        <FavoriteButton
          iconSize="l"
          game={game}
          casinoType={casinoType}
          className={styles.favoriteButton}
          serviceURL={serviceURL}
          redirectToPlay={true}
          title={t('web.casinoGames.showGame.favorite.title')}
        />
        {hasDemoSupport && !liteMode && (
          <ModeSwitcher setPlayMode={setPlayMode} playMode={playMode} />
        )}
      </Box>
    </Box>
  );
};
