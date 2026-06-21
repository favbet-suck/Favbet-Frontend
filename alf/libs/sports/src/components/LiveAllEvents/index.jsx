import { memo, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { xor } from 'lodash-es';
import { find, path, pathOr, pipe, propEq } from 'ramda';
import { Box, EmptyState } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import appInIframe from '@namespace/helpers/src/utils/appInIframe';
import { LocalizedLink, useI18n, useLocation } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useThemeComponents } from '@namespace/themes';
import { IS_WIDGET } from '@namespace/widget';
import { WidgetWrapper } from '../../common';
import BreadCrumbs from '../../common/BreadCrumbs';
import LiveLine from '../../common/LiveLine';
import SportbookSkelet from '../../common/SportbookSkelet';
import { EVENT_STATUS, MODE } from '../../constants';
import {
  useSportBySportSlug,
  useSportsbookSelector,
  useSportsbookStore
} from '../../store';
import { selectHasEvents } from './selectors';

import styles from './index.module.css';

const InnerLiveAllEvent = memo(
  ({ hashSportSlug, id, isLiveEvents, isEventsLoaded }) => {
    const { sports } = useOtherSettings();
    const livePageExpandedSports = sports?.livePageExpandedSports || 1;
    const sportByService = useSportsbookStore(
      pathOr([], ['sports', MODE.IN_PLAY])
    );
    const defaultExpandedLine = useMemo(() => {
      const expandedSport = find(
        propEq(hashSportSlug, 'sportSlug'),
        sportByService
      );

      return expandedSport
        ? [expandedSport.sportId]
        : sportByService
            ?.slice(0, livePageExpandedSports)
            .map((item) => item.sportId);
    }, [hashSportSlug, sportByService, livePageExpandedSports]);
    const [expandedLine, setExpandedLine] = useState();

    useEffect(() => {
      if (defaultExpandedLine?.length > 0 && expandedLine === undefined) {
        setExpandedLine(defaultExpandedLine);
      }
    }, [defaultExpandedLine, expandedLine]);

    return (
      <WidgetWrapper>
        {sportByService.map((sport) => (
          <LiveLine
            id={id}
            sport={sport || {}}
            key={`liveline-${sport.sportId}`}
            isLiveEvents={isLiveEvents}
            isReady={isEventsLoaded}
            isExpanded={expandedLine?.includes(sport.sportId)}
            setIsExpanded={(sportId) =>
              setExpandedLine((prev) =>
                xor(prev, [sportId]).slice(-livePageExpandedSports)
              )
            }
          />
        ))}
      </WidgetWrapper>
    );
  }
);

const EmptyStateComponent = () => {
  const { t } = useI18n();
  return (
    <Box direction="column" className={styles.emptyStateWrapper}>
      <EmptyState
        image={<Image name="general/looking_for" />}
        Link={LocalizedLink}
        text={t('sportsbook.emptyState.noEvents')}
      />
    </Box>
  );
};

const LiveAllEvents = ({ id }) => {
  const isEventsLoaded = useSportsbookStore('isEventsLoaded');
  const hasSports = useSportsbookStore(
    pipe(path(['sports', MODE.IN_PLAY, 'length']), (length) => length > 0)
  );
  const { hash } = useLocation();
  const { liveSportAll } = useGeneralRoutes();
  const currentSportSlug = hash.replace('#', '');
  const { sportId } = useSportBySportSlug(currentSportSlug, MODE.IN_PLAY) || {};
  const hasEvents = useSportsbookSelector(selectHasEvents, [sportId]);
  const inIframe = appInIframe() && IS_WIDGET;

  const { NoLiveEvents = EmptyStateComponent } = useThemeComponents();

  useEffect(() => {
    if (hasEvents && hasSports && currentSportSlug) {
      let sportSection;
      try {
        sportSection = document.querySelector(
          `[data-role="${currentSportSlug}"]`
        );
      } catch {
        sportSection = '';
      }

      scrollTo({ left: 0, top: sportSection ? sportSection.offsetTop : 0 });
    }
  }, [currentSportSlug, hasEvents, hasSports, liveSportAll]);

  return (
    <div className={clsx([!inIframe && styles.container])}>
      <InnerLiveAllEvent
        id={id}
        hashSportSlug={currentSportSlug}
        isLiveEvents={true}
        isEventsLoaded={isEventsLoaded}
      />
      <BreadCrumbs type={EVENT_STATUS.IN_PROGRESS} />
      {!isEventsLoaded && !hasSports && <SportbookSkelet />}
      {!hasSports && isEventsLoaded && (
        <Box direction="column" className={styles.emptyStateWrapper}>
          <NoLiveEvents />
        </Box>
      )}
    </div>
  );
};

export default LiveAllEvents;
