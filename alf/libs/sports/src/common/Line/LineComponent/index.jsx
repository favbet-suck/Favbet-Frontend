import { clsx } from 'clsx';
import { get } from 'lodash-es';
import { Box, EmptyState } from '@alf/uikit';
import { useComponentConfig, useOtherSettings } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useUserSettings } from '@namespace/user/src/store';
import { useScrollToElOnBack } from '../../../hooks/useScrollToElOnBack';
import { useSportsbookStore } from '../../../store';
import SportbookSkelet from '../../SportbookSkelet';
import EventsContainer from '../EventsContainer';
import { selectHasEventsIds, selectHasEventsMarketsIds } from '../selectors';

import styles from './index.module.css';

const Line = ({
  isShowEventGroup,
  isShowFlag,
  fetchEvents,
  isEventsLoading = true,
  isLoadingMore,
  activeHeadGroups,
  isCollapsibleTournaments = true,
  isShowEmpty = false,
  lineKey,
  showBorderIfEmpty = false,
  isLiveEvents = false,
  isReady = true,
  eventsToShow
}) => {
  const { lineViewType: lineView } = useUserSettings(['lineViewType']);
  const { t } = useI18n();
  const hasEventsIds = useSportsbookStore(selectHasEventsIds(lineKey));
  const hasEventsMarketsIds = useSportsbookStore(
    selectHasEventsMarketsIds(lineKey)
  );
  const otherSettings = useOtherSettings();
  const isShowStatUrl = get(otherSettings, 'sports.isShowStatUrl', true);
  const {
    paginationType,
    isDisplayHeadMarkets = true,
    eventsLimitByTournament
  } = useComponentConfig();

  useScrollToElOnBack(isEventsLoading || isLoadingMore);
  if (isEventsLoading) {
    return <SportbookSkelet />;
  }

  if (!isReady) {
    return null;
  }

  if (eventsToShow?.length > 0) {
    return (
      hasEventsIds &&
      hasEventsMarketsIds && (
        <EventsContainer
          isCollapsibleTournaments={isCollapsibleTournaments}
          eventsByGroups={eventsToShow}
          activeHeadGroups={activeHeadGroups}
          isShowEventGroup={isShowEventGroup}
          isShowFlag={isShowFlag}
          paginationType={paginationType}
          fetchEvents={fetchEvents}
          isLoadingMore={isLoadingMore}
          lineKey={lineKey}
          isShowStatUrl={isShowStatUrl}
          isDisplayHeadMarkets={isDisplayHeadMarkets}
          eventsLimitByTournament={eventsLimitByTournament}
          lineView={lineView}
          isLiveEvents={isLiveEvents}
        />
      )
    );
  }

  return (
    isShowEmpty && (
      <Box
        direction="column"
        className={clsx(
          showBorderIfEmpty && styles.emptyStateBorder,
          styles.emptyStateWrapper
        )}
      >
        <EmptyState
          dataRolePrefix="sport"
          image={
            <Image
              name="general/looking_for"
              className={styles.emptyStateImage}
            />
          }
          Link={LocalizedLink}
          text={t('sportsbook.emptyState.noEvents')}
          classNames={{
            textClassName: styles.emptyStateText
          }}
        />
      </Box>
    )
  );
};

export default Line;
