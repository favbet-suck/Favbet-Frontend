import { isEmpty } from 'lodash-es';
import { path, pipe } from 'ramda';
import { useConfig } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import {
  EventsLineHeader,
  EventsLineHeadGroups,
  EventsLineTitle,
  LineSport,
  WidgetWrapper
} from '../../common';
import { LINE_KEY, MODE } from '../../constants';
import { useActiveHeadGroups } from '../../hooks/useActiveHeadGroups';
import { useCyberSportGetPathParams } from '../../hooks/useCyberSportGetPathParams';
import { useGetActualCyberSportCategory } from '../../hooks/useGetActualCyberSportCategory';
import { useSportsbookStore } from '../../store';

import styles from './index.module.css';

export const CyberSportLiveCategoryEvents = ({ id }) => {
  const { t } = useI18n();
  const { config } = useConfig(id);
  const {
    category,
    isAllSports,
    activeSport = {}
  } = useCyberSportGetPathParams();
  const { sportId } = activeSport;
  const { categoryId, categoryName } = category || {};
  const categoryIds = useGetActualCyberSportCategory({
    onlyCategoryId: true
  });
  const lineKey = `${LINE_KEY.CYBERSPORT_LIVE}-${sportId}`;
  const isReady = useSportsbookStore('isTournamentCategoryReady');

  const {
    isHeadGroupsSortingEnabled,
    activeHeadGroupsAmount,
    isDisplayHeadMarkets = true
  } = config;
  const [activeHeadGroups, setActiveHeadGroups] = useActiveHeadGroups(
    isHeadGroupsSortingEnabled,
    activeHeadGroupsAmount,
    sportId,
    MODE.IN_PLAY
  );
  const hasEvents = useSportsbookStore(
    pipe(
      path(['lines', lineKey, 'eventsIds', 'length']),
      (length) => length > 0
    )
  );

  if (!sportId || (isReady && isEmpty(category) && !isAllSports)) {
    return null;
  }

  return (
    <WidgetWrapper
      className={`${styles.wrapper} ${!hasEvents ? styles.empty : ''}`}
      data-role="liveEvents"
    >
      {hasEvents && (
        <EventsLineHeader borderBottom={true} isCollapsible={false}>
          <EventsLineTitle
            title={categoryName || t('sportsBook.menu.cyberSport')}
            sportId={sportId}
            categoryId={categoryId}
            subtitle="Live"
            classNames={{
              subtitleClassName: styles.label
            }}
          />
          <EventsLineHeadGroups
            sport={{ sportId }}
            serviceId={MODE.IN_PLAY}
            isHeadGroupsSortingEnabled={true}
            activeHeadGroups={activeHeadGroups}
            setActiveHeadGroups={setActiveHeadGroups}
            isDisplayHeadMarkets={isDisplayHeadMarkets}
          />
        </EventsLineHeader>
      )}
      <LineSport
        id={id}
        activeHeadGroups={activeHeadGroups}
        sport={activeSport}
        categoryIds={categoryIds}
        lineKey={lineKey}
        serviceId={MODE.IN_PLAY}
        isExpanded={false}
        isShowFlag={false}
        isShowEmpty={false}
        isLiveEvents={true}
        isReady={hasEvents}
      />
    </WidgetWrapper>
  );
};
