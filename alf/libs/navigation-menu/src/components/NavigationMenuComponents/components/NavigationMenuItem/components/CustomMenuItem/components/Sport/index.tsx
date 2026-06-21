import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import clsx from 'clsx';
import { path } from 'ramda';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { MODE } from '@namespace/sports/src/constants';
import { useSportsbookStore } from '@namespace/sports/src/store';
import {
  type CustomMenuItemComponentProps,
  type CustomNavigationMenuItem,
  type DropdownComponent as DropdownComponentType
} from '../../../../../../../../types';
import { DropdownComponent } from '../../../../../DropdownComponent';
import {
  Sport as SportType,
  useGetSportsCategoriesItems
} from './hooks/useGetSportsCategoriesItems';

import styles from './index.module.css';

const SportsBookCommon = lazy(
  () => import('@namespace/sports/src/wrappers/SportsBookCommon')
);
const PreMatchSportsBookWrapper = lazy(
  () => import('@namespace/sports/src/wrappers/PreMatchSportsBook')
);
const TopEventsWrapper = lazy(
  () => import('@namespace/sports/src/wrappers/TopEvents2')
);

export const Sport = ({
  item,
  classNames,
  isMenuCollapsed,
  onDropDownHeaderMenuItemClick,
  onClick
}: CustomMenuItemComponentProps<
  CustomNavigationMenuItem & Partial<DropdownComponentType>
>) => {
  const sports: SportType[] | undefined = useSportsbookStore(
    path(['sports', MODE.PRE_MATCH])
  );
  const { isDesktop } = useDeviceStore();
  const { preMatchFavorites, preMatchLobby, preMatchSport } =
    useGeneralRoutes();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = useGetSportsCategoriesItems({
    sports,
    serviceId: MODE.PRE_MATCH,
    favouritesLink: preMatchFavorites
  });

  const dropDownComponent = useMemo(
    () =>
      ({
        id: 'sport',
        icon: item.icon,
        type: 'dropdown',
        link: isDesktop ? `${preMatchSport}/soccer` : preMatchLobby,
        label: item.label,
        localStorageStateKey: item.localStorageStateKey,
        items: categories,
        isActive: isDesktop ? false : undefined
      }) as DropdownComponentType,
    [categories, item, isDesktop, preMatchSport, preMatchLobby]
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
        onDropDownHeaderMenuItemClick={onDropDownHeaderMenuItemClick}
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
      />
      <Suspense>
        {isDropdownOpen && (
          <>
            <SportsBookCommon />
            <PreMatchSportsBookWrapper />
            <TopEventsWrapper />
          </>
        )}
      </Suspense>
    </>
  );
};
