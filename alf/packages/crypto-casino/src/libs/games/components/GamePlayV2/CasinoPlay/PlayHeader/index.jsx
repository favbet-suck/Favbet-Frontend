import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGetGameGoBackV2, useProvider } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { FavoriteButton } from '../../../GameItem/FavoriteButton';
import ModeSwitcher from './components/ModeSwitcher';

import styles from './index.module.css';

export const PlayHeader = ({
  game,
  serviceURL,
  casinoType,
  playMode,
  setPlayMode,
  hideControls = false
}) => {
  const { name, hasDemoSupport, providerId } = game;
  const { t } = useI18n();
  const { serviceId: providerServiceId } = useProvider(providerId);
  const goBack = useGetGameGoBackV2(serviceURL, providerServiceId);

  return (
    <Box
      align="center"
      justify="between"
      className={clsx(styles.header, hideControls && styles.headerMobile)}
      gap="ms"
    >
      <Box align="center" onClick={goBack} className={styles.backButton}>
        <Icon
          name="icons/general/nav/left"
          color="txt_color_1"
          size="s"
          className={styles.backIcon}
        />
        <AText
          component="p"
          breed="R"
          size="xl"
          color="txt_color_1"
          className={clsx(styles.name, hideControls && styles.nameMobile)}
        >
          {name}
        </AText>
      </Box>
      {!hideControls && (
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
          {hasDemoSupport && (
            <ModeSwitcher setPlayMode={setPlayMode} playMode={playMode} />
          )}
        </Box>
      )}
    </Box>
  );
};
