import { useCallback } from 'react';
import { path } from 'ramda';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { BaseMenuList, FavoritesLink } from '../../../common';
import { MODE } from '../../../constants';
import { useGetPathParams } from '../../../hooks/useGetPathParams';
import { useSportsbookStore } from '../../../store';
import { MenuHeader } from './components/MenuHeader';
import { ListAllItem } from './ListAllItem';

import styles from './index.module.css';

const LiveList = ({ id }) => {
  const { t } = useI18n();
  const { liveSport, liveSportAll, liveFavorites } = useGeneralRoutes();
  const { config } = useConfig(id);
  const { isShowAll = false, showCategories } = config;
  const sports = useSportsbookStore(path(['sports', MODE.IN_PLAY]));
  const { activeSport, category, eventId } = useGetPathParams(MODE.IN_PLAY);
  const { sportId: activeSportId } = activeSport || {};
  const { sportId: categorySportId, categoryId } = category || {};
  const logAmplitude = useLogAmplitude();

  const handleItemClick = useCallback(
    ({ name }) => {
      logAmplitude({
        actionName: LOG_ACTIONS.SPORTS_BOOK_SPORT_OPEN,
        attributes: {
          sport_name: name,
          entry_point: 'sports_list'
        },
        isMatchPath: true
      });
    },
    [logAmplitude]
  );

  return (
    <Box
      direction="column"
      className={styles.liveList}
      data-role="live-sport-menu-container"
    >
      <MenuHeader
        title="live.title"
        subTitle="live.subTitle"
        isLive={true}
        classNames={{
          headerClassName: styles.menuHeaderLive
        }}
        data-role="live-sport"
      />
      {isShowAll && (
        <ListAllItem
          route={liveSportAll}
          title={t('sportsBook.menu.allSports')}
          classNames={{ itemClass: styles.itemAll }}
          withIcons={isShowAll}
          data-role="live-list"
          onClick={() => handleItemClick({ name: 'all' })}
        />
      )}
      <FavoritesLink
        to={liveFavorites}
        title={t('sportsbook.favorites')}
        className={styles.favoriteItem}
        onClick={() => handleItemClick({ name: 'favorites' })}
      />
      <BaseMenuList
        sports={sports}
        serviceId={MODE.IN_PLAY}
        activeSportId={activeSportId}
        basePath={liveSport}
        showCategories={showCategories}
        eventId={eventId}
        categorySportId={categorySportId}
        categoryId={categoryId}
        keyProperty="sportId"
        showPinIcon={true}
      />
    </Box>
  );
};

export default LiveList;
