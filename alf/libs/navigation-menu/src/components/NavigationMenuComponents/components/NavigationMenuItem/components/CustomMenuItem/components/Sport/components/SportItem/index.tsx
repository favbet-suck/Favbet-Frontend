import { useCallback, useEffect, useRef, useState } from 'react';
import { isEmpty } from 'ramda';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useMatchPath } from '@namespace/router';
import { MODE } from '@namespace/sports/src/constants';
import { Category } from '@namespace/sports/src/store/types/category';
import { DropDownToggleButton } from '../../../../../../../../../../common/DropDownToggleButton';
import { type CustomMenuItemComponentProps } from '../../../../../../../../../../types';
import { LinkMenuItem } from '../../../../../LinkMenuItem';
import { useGetSelectedSportCategoryAndTournaments } from '../../hooks/useGetSelectedSportCategoryAndTournaments';
import { type SportMenuItem } from '../../hooks/useGetSportsCategoriesItems';
import { Counter } from '../Counter';
import { PinIcon } from './components/PinIcon';
import { SportCategories } from './components/SportCategories';

import styles from './index.module.css';

export const SportItem = ({
  item,
  isMenuCollapsed,
  isDropdownOpen,
  classNames,
  onClick
}: CustomMenuItemComponentProps<SportMenuItem>) => {
  const { sportId, sportSlug, serviceId, eventCount, isPinned } = item;
  const itemRef = useRef<HTMLAnchorElement>(null);

  const {
    preMatchLobby,
    preMatchSport,
    liveSport,
    cyberSport,
    cyberSportCategory,
    cyberSportTournament
  } = useGeneralRoutes();

  const logAmplitude = useLogAmplitude();

  const isPreMatchPage = !isEmpty(
    useMatchPath([preMatchLobby], {
      catchAll: true
    })
  );
  const isCyberSportPage = !isEmpty(
    useMatchPath([cyberSport, cyberSportCategory, cyberSportTournament], {
      catchAll: true
    })
  );
  const { selectedSportId, selectedCategoryId, selectedTournamentsIds } =
    useGetSelectedSportCategoryAndTournaments({ serviceId });

  const isCyberSportMenuItem = sportSlug === 'cybersports';
  const isCurrentServiceActive =
    (serviceId === MODE.PRE_MATCH && isPreMatchPage) ||
    (serviceId === MODE.IN_PLAY && !isPreMatchPage);

  const isSameSport =
    (isCyberSportPage && isCyberSportMenuItem) ||
    (sportId === selectedSportId && isCurrentServiceActive);

  const [isCategoriesExpanded, setIsCategoriesExpanded] = useState(isSameSport);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    if (isSameSport) {
      setIsCategoriesExpanded(true);

      if (isDropdownOpen) {
        timeoutId = setTimeout(() => {
          const itemRect = itemRef.current?.getBoundingClientRect();
          const navMenuContainer = document.querySelector(
            '#desktop-navigation-menu'
          );

          // in case if item is out of view
          if (
            itemRect &&
            navMenuContainer &&
            (itemRect.top < 0 ||
              itemRect.bottom > navMenuContainer.clientHeight)
          ) {
            navMenuContainer.scrollTo({
              top: navMenuContainer.scrollTop + (itemRect.top - 64 - 20), // compensate header height and padding
              behavior: 'smooth'
            });
          }
        }, 50);
      }
    }
    return () => clearTimeout(timeoutId);
  }, [isSameSport, isDropdownOpen]);

  const onSportClick = (
    sport: SportMenuItem,
    e: React.MouseEvent<HTMLElement>
  ) => {
    onClick?.(item, e);

    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_SPORT_OPEN,
      attributes: {
        sport_name: sport.sportName,
        sport_id: sport.sportId,
        entry_point: 'sports_list'
      }
    });
  };

  const onSportCategoryClick = useCallback(
    (category: Category) => {
      logAction(LOG_ACTIONS.MENU_CLICK, {
        item: isCyberSportMenuItem ? 'cyber-sport-category' : 'sport-category',
        type: category.categoryId.toString()
      });

      if (isCyberSportMenuItem) {
        logAmplitude({
          actionName: LOG_ACTIONS.SPORTS_BOOK_CYBERSPORT_OPEN,
          attributes: {
            cybersport_name: category.categoryName,
            cybersport_id: category.categoryId,
            entry_point: 'cybersports_list'
          }
        });
      }
    },
    [isCyberSportMenuItem, logAmplitude]
  );

  const onSportTournamentClick = useCallback(
    (tournamentId: number) => {
      logAction(LOG_ACTIONS.MENU_CLICK, {
        item: isCyberSportMenuItem
          ? 'cyber-sport-tournament'
          : 'sport-tournament',
        type: tournamentId.toString()
      });
    },
    [isCyberSportMenuItem]
  );

  if (serviceId === MODE.IN_PLAY) {
    return (
      <LinkMenuItem
        isMenuCollapsed={isMenuCollapsed}
        classNames={classNames?.item}
        onClick={(_item, e) => onSportClick(item, e)}
        item={{
          ...item,
          isActive: isSameSport,
          type: 'link' as const,
          link: `${liveSport}/${sportSlug}`,
          rightContent: (
            <>
              <PinIcon isPinned={isPinned} sportId={sportId} />
              <Counter eventCount={eventCount} />
            </>
          )
        }}
      />
    );
  }

  return (
    <Box direction="column">
      <LinkMenuItem
        ref={itemRef}
        isMenuCollapsed={isMenuCollapsed}
        classNames={classNames?.item}
        onClick={(_item, e) => {
          onSportClick(item, e);

          setIsCategoriesExpanded(!isCategoriesExpanded);
        }}
        item={{
          ...item,
          isActive: isSameSport && isCategoriesExpanded,
          type: 'link' as const,
          link: isCyberSportMenuItem
            ? cyberSport
            : `${preMatchSport}/${sportSlug}`,
          rightContent: (
            <>
              <PinIcon isPinned={isPinned} sportId={sportId} />

              {isSameSport ? (
                <DropDownToggleButton
                  isOpen={isCategoriesExpanded}
                  className={styles.toggleButton}
                  onDropDownToggleClick={(e) => {
                    e.preventDefault();
                    setIsCategoriesExpanded(!isCategoriesExpanded);
                  }}
                />
              ) : (
                <Counter eventCount={eventCount} />
              )}
            </>
          )
        }}
      />
      {isSameSport && !isMenuCollapsed && (
        <SportCategories
          serviceId={serviceId}
          sportSlug={sportSlug}
          baseCategoryUrl={isCyberSportMenuItem && cyberSportCategory}
          baseTournamentsUrl={isCyberSportMenuItem && cyberSportTournament}
          selectedSportId={sportId}
          selectedCategoryId={selectedCategoryId}
          selectedTournamentsIds={selectedTournamentsIds}
          isCategoriesExpanded={isCategoriesExpanded}
          isShowSportIconInsteadOfFlagIcon={isCyberSportMenuItem}
          onCategoryClick={onSportCategoryClick}
          onSportTournamentClick={onSportTournamentClick}
        />
      )}
    </Box>
  );
};
