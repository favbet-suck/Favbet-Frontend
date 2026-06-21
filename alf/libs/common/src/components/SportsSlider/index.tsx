import { useCallback } from 'react';
import { Box, GridItem } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { getPathToSports } from '@namespace/helpers';
import { LocalizedNavLink, useI18n } from '@namespace/i18n';
import { getSportIcon, SportIconId } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useActiveRoute } from '../../hooks/useActiveRoute';
import { SportSliderSkelet } from './components/SportsSliderSkelet';

import styles from './index.module.css';

export type SportItem = {
  sportId: SportIconId;
  sportName: string;
  sportSlug: string;
  eventCount: number;
  isPinned?: boolean;
};

export type SportsSliderProps = {
  items: SportItem[];
  routeBase: string;
  routeAll: string;
  routeFavorites: string;
  isShowAll?: boolean;
  isWithPadding?: boolean;
  favoritesCount?: number;
  allCount?: number;
  allSportIcon?: string;
  allSportsTKey?: string;
  favoritesTKey?: string;
  isCyberSport?: boolean;
};

type GridItemClickParams = {
  sportName: string;
  sportId?: string | number;
};

export const SportsSlider = ({
  items,
  routeBase,
  routeAll,
  routeFavorites,
  isShowAll,
  isWithPadding,
  favoritesCount,
  allCount,
  allSportIcon,
  allSportsTKey = 'sportsBook.menu.allSports',
  favoritesTKey = 'sportsbook.favorites',
  isCyberSport
}: SportsSliderProps) => {
  const isLoggedIn = useIsLoggedIn();
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();
  const { cyberSport } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();
  const { isMatchingRoute } = useActiveRoute();

  const handleGridItemClick = useCallback(
    ({ sportName, sportId }: GridItemClickParams) => {
      if (isCyberSport) {
        logAmplitude({
          actionName: LOG_ACTIONS.SPORTS_BOOK_CYBERSPORT_OPEN,
          attributes: {
            cybersport_name: sportName,
            entry_point: 'cybersports_carousel',
            ...(sportId && { cybersport_id: sportId })
          }
        });
      } else {
        logAmplitude({
          actionName: LOG_ACTIONS.SPORTS_BOOK_SPORT_OPEN,
          attributes: {
            sport_name: sportName,
            entry_point: 'sports_carousel',
            ...(sportId && { sport_id: sportId })
          },
          isMatchPath: true
        });
      }
    },
    [logAmplitude, isCyberSport]
  );

  if (!items.length) {
    return <SportSliderSkelet items={12} />;
  }

  return (
    <Box
      data-role="sport-slider"
      padding={isWithPadding ? 'm s' : 's'}
      className={styles.container}
      gap="xs"
    >
      {isShowAll && (
        <GridItem
          component={LocalizedNavLink}
          to={routeAll}
          count={allCount}
          iconName={allSportIcon ?? getSportIcon(null)}
          text={t(allSportsTKey)}
          actionType="color2"
          size={isMobile ? 'xs' : 'm'}
          data-role="sport-slider-item-all"
          onClick={() => handleGridItemClick({ sportName: 'all' })}
          isActive={isMatchingRoute(routeAll)}
        />
      )}
      {isLoggedIn && (
        <GridItem
          data-role="sport-slider-item-favorites"
          component={LocalizedNavLink}
          to={routeFavorites}
          count={favoritesCount}
          iconName="icons/general/state/favorite-on"
          text={t(favoritesTKey)}
          actionType="color2"
          size={isMobile ? 'xs' : 'm'}
          className={styles.favoritesLink}
          onClick={() => handleGridItemClick({ sportName: 'favorites' })}
          isActive={isMatchingRoute(routeFavorites)}
        />
      )}

      {items.map(({ sportId, sportName, sportSlug, eventCount, isPinned }) => {
        const to = getPathToSports(
          `${routeBase}/${sportSlug}`,
          cyberSport,
          sportId as unknown as number
        );

        return (
          <GridItem
            data-role={`sport-slider-item-${sportId}`}
            key={sportId}
            component={LocalizedNavLink}
            to={getPathToSports(
              `${routeBase}/${sportSlug}`,
              cyberSport,
              sportId as unknown as number
            )}
            count={eventCount}
            iconName={getSportIcon(sportId)}
            text={sportName}
            actionType="color2"
            size={isMobile ? 'xs' : 'm'}
            isPinned={isPinned}
            onClick={() => handleGridItemClick({ sportName, sportId })}
            isSportsSlider={true}
            isActive={isMatchingRoute(to)}
          />
        );
      })}
    </Box>
  );
};
