import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import clsx from 'clsx';
import { path } from 'ramda';
import { useGeneralRoutes } from '@namespace/cms';
import { MODE } from '@namespace/sports/src/constants';
import { useSportsbookStore } from '@namespace/sports/src/store';
import {
  type CustomMenuItemComponentProps,
  type CustomNavigationMenuItem,
  type DropdownComponent as DropdownComponentType
} from '../../../../../../../../types';
import { DropdownComponent } from '../../../../../DropdownComponent';
import { useGetSportsCategoriesItems } from '../Sport/hooks/useGetSportsCategoriesItems';

import styles from '../Sport/index.module.css';

const SportsBookCommon = lazy(
  () => import('@namespace/sports/src/wrappers/SportsBookCommon')
);

type Sport = {
  eventCount: number;
  sportId: number;
  sportName: string;
  sportShortName: string;
  sportSlug: string;
  sportWeigh: number;
};

export const LiveSport = ({
  classNames,
  item,
  isMenuCollapsed,
  onClick,
  onDropDownHeaderMenuItemClick
}: CustomMenuItemComponentProps<
  CustomNavigationMenuItem & Partial<DropdownComponentType>
>) => {
  const sports: Sport[] | undefined = useSportsbookStore(
    path(['sports', MODE.IN_PLAY])
  );
  const { liveFavorites } = useGeneralRoutes();

  const categories = useGetSportsCategoriesItems({
    sports,
    serviceId: MODE.IN_PLAY,
    favouritesLink: liveFavorites
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropDownComponent = useMemo(
    () =>
      ({
        id: 'live-sport',
        icon: item.icon,
        type: 'dropdown',
        link: item.link,
        label: item.label,
        localStorageStateKey: item.localStorageStateKey,
        items: categories
      }) as DropdownComponentType,
    [categories, item]
  );

  const onDropDownStateChangeHandler = useCallback(
    (isOpen: boolean) => setIsDropdownOpen(isOpen),
    []
  );

  return (
    <>
      <DropdownComponent
        setIsDropdownOpen={onDropDownStateChangeHandler}
        isMenuCollapsed={isMenuCollapsed}
        component={dropDownComponent}
        classNames={{
          ...classNames?.dropdown,
          listItem: {
            ...classNames?.dropdown?.listItem,
            icon: {
              wrapper: clsx(
                classNames?.item?.icon?.wrapper,
                clsx(styles.sportIcon, isMenuCollapsed && styles.collapsed)
              )
            }
          }
        }}
        onNavigationItemClick={(currentItem, e) => {
          onClick?.(currentItem as DropdownComponentType, e);
        }}
        onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClick}
      />
      <Suspense>{isDropdownOpen && <SportsBookCommon />}</Suspense>
    </>
  );
};
