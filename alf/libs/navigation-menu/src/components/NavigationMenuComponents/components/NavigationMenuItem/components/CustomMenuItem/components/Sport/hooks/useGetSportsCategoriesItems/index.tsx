import { useMemo } from 'react';
import { pathOr } from 'ramda';
import { getSportIcon, Icon, SportIconId } from '@namespace/icons2';
import { MODE } from '@namespace/sports/src/constants';
import {
  useSportsBookDataState,
  useSportsbookStore
} from '@namespace/sports/src/store';
import { ServiceId } from '@namespace/sports/src/store/types';
import { CUSTOM_MENU_ITEMS_NAMES } from '../../../../../../../../../../constants';
import { type CustomNavigationMenuItem } from '../../../../../../../../../../types';

import styles from '../../index.module.css';

export type Sport = {
  eventCount: number;
  sportId: number;
  sportName: string;
  sportShortName: string;
  sportSlug: string;
  sportWeigh: number;
};

export type SportMenuItem = CustomNavigationMenuItem &
  Sport & {
    serviceId: ServiceId;
    isPinned: boolean;
  };

const SKELETON_ITEMS_COUNT = 14;

export const useGetSportsCategoriesItems = ({
  sports,
  serviceId,
  favouritesLink
}: {
  sports?: Sport[];
  serviceId: ServiceId;
  favouritesLink: string;
}) => {
  const { isSportsBookDataLoaded } = useSportsBookDataState();
  const favoritesSports = useSportsbookStore(
    pathOr([], ['favorites', 'sports'])
  );

  const sportMenuItems = useMemo(
    () =>
      (sports || []).reduce(
        (acc, sport) => {
          const isPinned = favoritesSports.some((id) => id === sport.sportId);

          const sportItem = {
            id: sport.sportId.toString(),
            type:
              serviceId === MODE.IN_PLAY
                ? CUSTOM_MENU_ITEMS_NAMES.LiveSportItem
                : CUSTOM_MENU_ITEMS_NAMES.SportItem,
            label: sport.sportName,
            icon: getSportIcon(sport.sportId as unknown as SportIconId),
            isPinned,
            serviceId,
            ...sport
          };

          if (isPinned) {
            acc.pinnedItems.push(sportItem);
          } else {
            acc.items.push(sportItem);
          }

          return acc;
        },
        { pinnedItems: [], items: [] } as {
          pinnedItems: SportMenuItem[];
          items: SportMenuItem[];
        }
      ),
    [sports, favoritesSports, serviceId]
  );
  const menuItems = useMemo(
    () =>
      isSportsBookDataLoaded
        ? [...sportMenuItems.pinnedItems, ...sportMenuItems.items]
        : new Array(SKELETON_ITEMS_COUNT).fill(null).map((_, index) => ({
            isLoading: true,
            type: `sport-item-loading-${index}`
          })),
    [isSportsBookDataLoaded, sportMenuItems]
  );
  const favouriteMenuItem = useMemo(
    () => ({
      type: 'link',
      label: 'sportsbook.favorites',
      link: favouritesLink,
      isHiddenForUnauthorized: true,
      icon: (
        <Icon
          name="icons/general/state/favorite-on"
          size="m"
          color="state_favorite"
          className={styles.favoriteIcon}
        />
      )
    }),
    [favouritesLink]
  );
  const topEventsMenuItem = useMemo(
    () => ({
      type: CUSTOM_MENU_ITEMS_NAMES.TopEvents,
      label: 'sportsbook.topEvents.header',
      icon: '/minio/navigation-menu/top-events.svg'
    }),
    []
  );
  const resultsMenuItem = useMemo(
    () => ({
      icon: '/minio/navigation-menu/result.svg',
      link: '/results',
      type: 'link',
      label: 'web.mobilenavmenu.title.result'
    }),
    []
  );

  return [
    serviceId === MODE.PRE_MATCH
      ? [favouriteMenuItem, topEventsMenuItem]
      : [favouriteMenuItem],
    menuItems,
    serviceId === MODE.PRE_MATCH ? [resultsMenuItem] : []
  ];
};
