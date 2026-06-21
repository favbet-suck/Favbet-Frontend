import {
  Fragment,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';
import { useFavorites, useSportsBookDataState } from '../../store';
import { sortFavoriteSports } from '../../utils';
import { Categories } from '../Categories';
import { MenuListSkelet } from '../MenuListSkelet';
import { SportItem } from '../SportItem';

import styles from './index.module.css';

const BaseMenuList = ({
  sports = [],
  activeSportId,
  basePath,
  categoryRoute,
  showCategories,
  serviceId,
  eventId,
  categorySportId,
  categoryId,
  countable = true,
  keyProperty,
  showPinIcon = false,
  categoriesWithIcon
}) => {
  const [isVisibleCurrentCategories, setIsVisibleCurrentCategories] =
    useState(true);
  const favoritesSports = useFavorites('sports');
  const { isSportsBookDataLoaded } = useSportsBookDataState();

  useEffect(() => {
    if (
      categoryId &&
      activeSportId === categorySportId &&
      !isVisibleCurrentCategories
    ) {
      setIsVisibleCurrentCategories(true);
    }
  }, [categoryId]);

  useEffect(() => {
    if (eventId) {
      setIsVisibleCurrentCategories(true);
    }
  }, [eventId]);

  const items = useMemo(
    () => sortFavoriteSports(sports, favoritesSports),
    [sports, favoritesSports]
  );

  const onSportToggle = useCallback(
    (sportId) => {
      setIsVisibleCurrentCategories(
        sportId === activeSportId ? !isVisibleCurrentCategories : true
      );
    },
    [activeSportId, isVisibleCurrentCategories]
  );

  if (!isSportsBookDataLoaded) {
    return <MenuListSkelet />;
  }

  return items.map((item) => {
    const { sportId, sportSlug } = item;
    const isSameSport = sportId === activeSportId;

    return (
      <Fragment key={`sportItem-${item[keyProperty]}`}>
        <SportItem
          sport={item}
          isExpanded={isVisibleCurrentCategories}
          onToggle={onSportToggle}
          basePath={basePath}
          isActive={isSameSport}
          withCounter={countable && (!isSameSport || !showCategories)}
          withExpandIcon={isSameSport && showCategories}
          showPinIcon={showPinIcon}
        />
        {showCategories && isSameSport && isVisibleCurrentCategories && (
          <div className={styles.wrapper}>
            <Categories
              serviceId={serviceId}
              activeCategoryId={categoryId}
              categoryRoute={categoryRoute}
              sportSlug={sportSlug}
              withIcon={categoriesWithIcon}
            />
          </div>
        )}
      </Fragment>
    );
  });
};

export default memo(BaseMenuList);
