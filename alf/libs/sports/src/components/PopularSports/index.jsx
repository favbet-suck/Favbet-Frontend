import { useCallback } from 'react';
import { AText, Box, Button, GridItem } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useComponentConfig, useGeneralRoutes } from '@namespace/cms';
import { getPathToSports } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { getSportIcon, Icon } from '@namespace/icons2';
import { usePopularSports } from '../../store';
import { useGetTileParams } from './hooks';

import styles from './index.module.css';

export const PopularSports = () => {
  const { t } = useI18n();
  const { viewAllUrl } = useComponentConfig();
  const popularSports = usePopularSports();
  const {
    preMatchSport: baseRoute,
    liveSportAll,
    cyberSport,
    promotions
  } = useGeneralRoutes();
  const { tilesNumber, tileSize } = useGetTileParams();
  const logAmplitude = useLogAmplitude();

  const handleLinkViewAllClick = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.SECTION_OPEN,
      attributes: { entry_point: 'lobby', section_open: viewAllUrl },
      isMatchPath: false,
      isMatchSection: true,
      additionalRoutes: { promotions }
    });
  }, [logAmplitude, viewAllUrl]);

  const handleGridItemClick = useCallback(({ sportName, sportId }) => {
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_SPORT_OPEN,
      attributes: {
        entry_point: 'sports_carousel',
        sport_name: sportName,
        sport_id: sportId
      },
      isMatchPath: true
    });
  }, []);

  if (popularSports.length === 0) {
    return null;
  }

  const actualSports = popularSports.slice(
    0,
    viewAllUrl ? tilesNumber - 1 : tilesNumber
  );

  return (
    <Box data-role="popular-sports" direction="column" padding="s" gap="s">
      <Box justify="between" align="center">
        <AText
          data-role="popular-sports-title"
          breed="BU"
          size="l"
          color="txt_color_1"
        >
          {t('web.sportsbook.popularsports.title')}
        </AText>
        {viewAllUrl && (
          <LocalizedLink onClick={handleLinkViewAllClick} to={viewAllUrl}>
            <Button
              data-role="popular-sports-go-to"
              intent="quaternary"
              actionType="color2"
              size="m"
              iconRight={<Icon name="icons/general/nav/go-to" />}
            >
              {t('web.sportsbook.popularsports.viewall.link')}
            </Button>
          </LocalizedLink>
        )}
      </Box>
      <Box
        data-role="popular-sports-slider"
        className={styles.popularSportsSlider}
        gap="s"
      >
        <GridItem
          data-role="popular-sports-live"
          component={LocalizedLink}
          to={liveSportAll}
          iconName="icons/nav_menu/live"
          text={t('web.sportsbook.popularsports.liveitem')}
          size={tileSize}
          actionType="color2"
          isActive={true}
          className={styles.gridItem}
        />
        {actualSports.map(({ sportId, sportSlug, sportName }) => (
          <GridItem
            data-role={`popular-sports-${sportId}`}
            key={sportId}
            component={LocalizedLink}
            to={getPathToSports(
              `${baseRoute}/${sportSlug}`,
              cyberSport,
              sportId
            )}
            iconName={getSportIcon(sportId)}
            text={sportName}
            size={tileSize}
            className={styles.gridItem}
            onClick={() => handleGridItemClick({ sportName, sportId })}
          />
        ))}
      </Box>
    </Box>
  );
};
