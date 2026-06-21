import { useCallback, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useComponentConfig, useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import BaseSectionButton from '../../common/SectionButton';
import { MODE } from '../../constants';
import { useGetPathParams } from '../../hooks/useGetPathParams';
import {
  useSport,
  useSportsBookDataState,
  useSportsbookSelector,
  useSportsEventCount
} from '../../store';
import Skelet from './common/Skelet';
import { selectFirstSportSorted } from './selectors';

import styles from './index.module.css';

const LiveEventsButton = ({
  propLink = '',
  labelFirstPart = '',
  labelSecondPart = '',
  isDisplayCount = true
}) => {
  const { t } = useI18n();
  const config = useComponentConfig();
  const { isShowAll = false } = config;
  const { liveSport, liveSportAll } = useGeneralRoutes();
  const { isSportLoaded, activeSport } = useGetPathParams(MODE.PRE_MATCH);
  const { sportId, sportSlug: activeSportSlug } = activeSport || {};
  const { isSportsBookDataLoaded } = useSportsBookDataState();
  const { SectionButton = BaseSectionButton } = useThemeComponents();
  const logAmplitude = useLogAmplitude();
  const sportDataActiveSport = useSport(sportId, MODE.IN_PLAY); // looking for active sport data
  // looking for mostWeightSport data (for lobby)
  const sportDataWeightFullSport = useSportsbookSelector(
    selectFirstSportSorted,
    [MODE.IN_PLAY]
  );

  const sportData = !isEmpty(activeSport)
    ? sportDataActiveSport
    : sportDataWeightFullSport;

  const {
    sportSlug = 0,
    eventCount = 0,
    sportId: sportid,
    sportName
  } = sportData || {};

  const handleClick = useCallback(() => {
    logAction(LOG_ACTIONS.LIVE_EVENTS, {
      sportid,
      sportName
    });
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_SPORT_OPEN,
      attributes: {
        sport_id: sportid,
        sport_name: sportName,
        entry_point: 'goto_button'
      },
      isMatchPath: true
    });
  }, [sportid, sportName, logAmplitude]);

  const link = () => {
    if (propLink) {
      return propLink;
    }
    if (isShowAll) {
      return `${liveSportAll}`;
    }
    return `${liveSport}/${activeSportSlug || sportSlug}`;
  };

  const allCount = useSportsEventCount([MODE.IN_PLAY], sportId);

  const eventsCount = useMemo(() => {
    if (isDisplayCount) {
      return isShowAll ? allCount : eventCount;
    }

    return '';
  }, [allCount, eventCount, isDisplayCount, isShowAll]);

  if (!isSportsBookDataLoaded) {
    return <Skelet />;
  }

  return (
    eventCount > 0 &&
    isSportLoaded &&
    activeSport &&
    sportSlug && (
      <SectionButton
        onClick={handleClick}
        count={eventsCount}
        labelFirstPart={labelFirstPart || t('sportsbook.events.goTo')}
        labelSecondPart={labelSecondPart || t('sportsbook.events.liveEvents')}
        link={link()}
        className={styles.sectionButton}
        data-role="go-to-live-btn"
      />
    )
  );
};

export default LiveEventsButton;
