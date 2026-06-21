import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { isEmpty } from 'lodash-es';
import { includes, pathOr, pipe } from 'ramda';
import { Box, Overlay } from '@alf/uikit';
import {
  useComponentConfig,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { FILTER_ALL_VALUE, Meta, useFixScroll } from '@namespace/common';
import { usePrevious } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  BackHeaderCommon,
  CategoriesDrawer,
  CategoriesTitle,
  EmptyState404,
  EventsLineHeader,
  EventsLineHeadGroups,
  EventsLineHeadGroupsFilterDropdown,
  LineSport,
  TournamentsMenu
} from '../../common';
import BreadCrumbs from '../../common/BreadCrumbs';
import { LINE_KEY, MODE } from '../../constants';
import { useActiveHeadGroups } from '../../hooks/useActiveHeadGroups';
import { useEventsTimeFilter } from '../../hooks/useEventsTimeFilter';
import { useGetPathParams } from '../../hooks/useGetPathParams';
import { useSportsbookStore } from '../../store';

import styles from './index.module.css';

// todo: refactor: remake it the same way as BasePreMatchTournamentEvents, reuse BasePreMatchEvents instead of directly placing Line and BreadCrumbs, move header to a separate component (like in PreMatchTournamentEventsExtended).
export const PreMatchCategoryEventsExtended = () => {
  const containerRef = useRef(null);
  const [tournament, setTournament] = useState(null);
  const [isCategoriesOpened, setIsCategoriesOpened] = useState(false);
  const isReady = useSportsbookStore('isTournamentCategoryReady');
  const { t, f } = useI18n();
  const toggleCategories = (e) => {
    e.stopPropagation();
    return setIsCategoriesOpened((prev) => !prev);
  };
  const { preMatchCategory, home } = useGeneralRoutes();
  const config = useComponentConfig();
  const {
    filters,
    isHeadGroupsSortingEnabled,
    activeHeadGroupsAmount,
    isDisplayHeadMarkets = true
  } = config;
  const {
    isShowAll,
    isShowStartingSoon,
    default: defaultFilter,
    ...filterConfig
  } = filters;
  const { filter, setFilter } = useEventsTimeFilter({
    initialFilter: {
      [defaultFilter]: defaultFilter
    },
    filterConfig
  });
  const { isSportLoaded, activeSport, category, categoryId } = useGetPathParams(
    MODE.PRE_MATCH
  );
  const { categoryName = '' } = category || {};
  const prevCategoryId = usePrevious(categoryId);
  const { sportId, sportName = '', sportSlug } = activeSport || {};
  const [activeHeadGroups, setActiveHeadGroups] = useActiveHeadGroups(
    isHeadGroupsSortingEnabled,
    activeHeadGroupsAmount,
    sportId,
    MODE.PRE_MATCH
  );
  const lineKey = `${LINE_KEY.PRE_MATCH}-${sportId}`;
  const isPinned = useSportsbookStore(
    pipe(pathOr([], ['favorites', 'categories']), includes(categoryId))
  );
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.category;

  const [search, setSearch] = useSearchParams();

  useEffect(() => {
    const sTournament = search.get('tournament');
    const numTournament = parseInt(sTournament, 10);
    const tId = Number.isFinite(numTournament) ? numTournament : sTournament;
    if (tId !== tournament) {
      setTournament(tId);
    }
  }, [search, tournament]);

  const selectTournament = useCallback(
    (tId) => {
      setSearch((sp) => {
        if (tId) {
          sp.set('tournament', tId);
        } else {
          sp.delete('tournament');
        }
        return sp;
      });
    },
    [setSearch]
  );

  useFixScroll('CategoriesDrawer', containerRef, isCategoriesOpened);

  const handleDefaultFilterChange = useCallback(() => {
    setFilter({ [FILTER_ALL_VALUE]: FILTER_ALL_VALUE });
  }, [setFilter]);

  if (
    (isReady && isEmpty(category)) ||
    (isSportLoaded && !activeSport && sportSlug) ||
    (!categoryId && !window.IS_SSR)
  ) {
    return (
      <EmptyState404
        imageType={screenType?.images}
        text={t(screenType?.text) || t('web.sports.noCategory')}
        linkPath={screenType?.linkPath || home}
        linkText={t(screenType?.linkText) || t('home')}
      />
    );
  }

  // TODO: this "force component unmount" sounds like dirty hack. Should look into it.
  // Add key to force component unmount on category change
  return (
    <>
      <Meta
        replacers={[
          t('sports.title'),
          sportName,
          categoryName,
          f.getDateTime().toFormat('yyyy')
        ]}
      />
      <Box key={categoryId} direction="column">
        <BackHeaderCommon
          Title={() => (
            <CategoriesTitle
              categoryName={categoryName}
              sportName={sportName}
              onToggleMenu={toggleCategories}
              isCategoriesOpened={isCategoriesOpened}
            />
          )}
          arrowBackIcon={
            <Icon
              size="s"
              name="icons/general/nav/back"
              color="line_header_txt"
            />
          }
          sportId={sportId}
          categoryId={categoryId}
          pinnedType="category"
          isPinned={isPinned}
          containerClassName={styles.headerContainer}
          showPinIcon={true}
        />
        <Box direction="column">
          {isCategoriesOpened && (
            <Overlay
              onClick={toggleCategories}
              classNames={{
                contentClass: styles.overlay,
                wrapperClass: styles.wrapper
              }}
            >
              <CategoriesDrawer
                ref={containerRef}
                serviceId={MODE.PRE_MATCH}
                categoryRoute={preMatchCategory}
                activeCategoryId={categoryId}
                sportSlug={sportSlug}
              />
            </Overlay>
          )}
          <TournamentsMenu
            serviceId={MODE.PRE_MATCH}
            onSelect={selectTournament}
            activeTournament={tournament}
          />
          <EventsLineHeader
            isCollapsible={false}
            borderBottom={true}
            key="dark-header"
          >
            <EventsLineHeadGroupsFilterDropdown
              filterConfig={filterConfig}
              filterValue={filter}
              isShowAll={isShowAll}
              isShowStartingSoon={isShowStartingSoon}
              onSetFilter={setFilter}
              className={styles.timeFilterDropdown}
            />
            <EventsLineHeadGroups
              serviceId={MODE.PRE_MATCH}
              sport={activeSport}
              isHeadGroupsSortingEnabled={true}
              activeHeadGroups={activeHeadGroups}
              setActiveHeadGroups={setActiveHeadGroups}
              isDisplayHeadMarkets={isDisplayHeadMarkets}
            />
          </EventsLineHeader>
          <LineSport
            filter={filter}
            defaultFilter={defaultFilter}
            activeHeadGroups={activeHeadGroups}
            tournamentsIds={
              // Prevent race condition with URL parameter updates
              tournament &&
              (prevCategoryId === categoryId || prevCategoryId == null)
                ? [tournament]
                : []
            }
            sport={activeSport}
            categoryIds={categoryId ? [categoryId] : []}
            lineKey={lineKey}
            serviceId={MODE.PRE_MATCH}
            isExpanded={false}
            isShowEmpty={true}
            onDefaultFilterChange={handleDefaultFilterChange}
            isReady={isReady}
          />
        </Box>
        <BreadCrumbs
          categoryId={categoryId}
          categoryName={categoryName}
          sportName={sportName}
          sportSlug={sportSlug}
        />
      </Box>
    </>
  );
};
