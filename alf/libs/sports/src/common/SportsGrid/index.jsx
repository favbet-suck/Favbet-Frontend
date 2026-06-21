import { useCallback, useEffect, useMemo, useRef } from 'react';
import { AText, Box, GridItem } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { HEADER_HEIGHT } from '@namespace/common';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import { getPathToSports, scrollTo, usePrevious } from '@namespace/helpers';
import { LocalizedNavLink, useI18n } from '@namespace/i18n';
import { getSportIcon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useAdvFilterStore } from '../../storeAdvFilter';
import { BadgeNew } from '../AdvFilter/BadgeNew';
import Skelet from './common/Skelet';

import styles from './index.module.css';

const getSportGridSize = (
  formFactor = FORM_FACTORS_MAP.MOBILE,
  pageType = FORM_FACTORS_MAP.MOBILE,
  isTablet
) => {
  if (formFactor === FORM_FACTORS_MAP.MOBILE) {
    return 'xs';
  }
  if (formFactor === FORM_FACTORS_MAP.TABLET) {
    return 'm';
  }
  if (pageType !== FORM_FACTORS_MAP.DESKTOP) {
    return pageType === FORM_FACTORS_MAP.MOBILE && !isTablet ? 'xs' : 'm';
  }
  return 'l';
};

export const SportsGrid = ({
  title,
  titleContent,
  list = [],
  baseRoute,
  isShowAllSports,
  onToggle,
  isShowCounters
}) => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const { deviceFormFactor, isTablet, pageType } = useDeviceStore();
  const gridSize = useMemo(
    () => getSportGridSize(deviceFormFactor, pageType, isTablet),
    [deviceFormFactor, isTablet, pageType]
  );
  const { preMatchFavorites, cyberSport, customFilter } = useGeneralRoutes();
  const advFilter = useAdvFilterStore('advFilter');
  const rootRef = useRef();
  const isShowAllSportsPrev = usePrevious(isShowAllSports);
  const logAmplitude = useLogAmplitude();

  const handleGridItemClick = useCallback(
    ({ name, sportId }) => {
      logAmplitude({
        actionName: LOG_ACTIONS.SPORTS_BOOK_SPORT_OPEN,
        attributes: {
          sport_name: name,
          entry_point: 'sports_list',
          ...(sportId && { sport_id: sportId })
        },
        isMatchPath: true
      });
    },
    [logAmplitude]
  );

  useEffect(() => {
    if (!isShowAllSports && isShowAllSportsPrev) {
      const getTop = (el) => {
        if (!el || el === document.body) {
          return 0;
        }

        return el.offsetTop + getTop(el.offsetParent);
      };

      const top = getTop(rootRef.current) - HEADER_HEIGHT;
      scrollTo({ top });
    }
  }, [isShowAllSports, isShowAllSportsPrev]);

  return (
    <Box direction="column" padding="s" ref={rootRef}>
      <Box
        data-role="sport-lobby-items-header"
        align="center"
        justify="between"
        padding="s"
        className={styles.header}
      >
        <AText breed="BU" size="xl" color="sm_title_txt">
          {title}
        </AText>
        {titleContent}
      </Box>
      <div
        className={`${styles.container} ${styles[gridSize]}`}
        data-role="sport-lobby-items-wrapper"
      >
        {!list.length ? (
          <Skelet />
        ) : (
          <>
            {isLoggedIn && (
              <GridItem
                key="sportsbook.favorites"
                component={LocalizedNavLink}
                to={preMatchFavorites}
                iconName="icons/general/state/favorite-on"
                text={t('sportsbook.favorites')}
                size={gridSize}
                className={styles.favoritesLink}
                titleClassName={styles.decorationText}
                data-role="sport-lobby-item-show-favorites"
                onClick={() => handleGridItemClick({ name: 'favorites' })}
              />
            )}
            {advFilter?.length > 0 && (
              <GridItem
                data-role="sport-lobby-item-custom-filter"
                key="sports-custom-filter-link"
                component={LocalizedNavLink}
                to={customFilter}
                iconName="icons/nav_menu/sports"
                text={t('sportsBook.sportsMenu.CustomFilter')}
                size={gridSize}
                titleClassName={styles.decorationText}
                overlayContent={
                  <BadgeNew size="2xs" className={styles.advFilterBadgeNew} />
                }
                onClick={() => handleGridItemClick({ name: 'my_line' })}
              />
            )}
            {list.map(({ sportId, slug, count, name, isPinned }) => (
              <GridItem
                key={sportId}
                component={LocalizedNavLink}
                to={getPathToSports(
                  `${baseRoute}/${slug}`,
                  cyberSport,
                  sportId
                )}
                count={isShowCounters ? count : undefined}
                iconName={getSportIcon(sportId)}
                text={name}
                size={gridSize}
                isPinned={isPinned}
                titleClassName={styles.decorationText}
                data-role={`sport-lobby-item-${sportId}`}
                onClick={() => handleGridItemClick({ name, sportId })}
              />
            ))}
            <GridItem
              onClick={onToggle}
              text={t(`sportsmenu.${isShowAllSports ? 'hide' : 'show'}All`)}
              iconName="icons/general/item/list"
              size={gridSize}
              titleClassName={styles.decorationText}
              data-role="sport-lobby-item-show-all"
            />
          </>
        )}
      </div>
    </Box>
  );
};
