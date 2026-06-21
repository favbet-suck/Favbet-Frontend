import { Fragment } from 'react';
import clsx from 'clsx';
import { path } from 'ramda';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { useLiteModeForTopEvents } from '@namespace/lite-mode';
import { sportsbookActions, useSportsbookStore } from '../../store';
import { EventLink } from './common/EventLink';
import { Skelet } from './common/Skelet';
import { TournamentLink } from './common/TournamentLink';
import { TOP_EVENTS_GROWS_MAP } from './constants';

import styles from './index.module.css';

const { SET_IS_TOP_EVENTS_LOAD_DISABLED } = sportsbookActions;

export const CommonTopEventsMenu = ({
  presets = [],
  classNames = {},
  itemClassNames = {},
  isShowImages = false,
  topEventsLoading = false
}) => {
  const { isContentVisible, setContentVisible, showLoadIcon } =
    useLiteModeForTopEvents();
  const logAmplitude = useLogAmplitude();
  const { t } = useI18n();
  const isTopPreMatchLoaded = useSportsbookStore(
    path(['topPreMatchEventsDataState', 'isLoaded'])
  );
  const isTopLoaded = useSportsbookStore(
    path(['topEventsDataState', 'isLoaded'])
  );
  const isLoaded = isTopPreMatchLoaded || isTopLoaded;
  const showSkelet = !isContentVisible || topEventsLoading || !isLoaded;
  const showContent = isContentVisible && !topEventsLoading && isLoaded;
  const topEventsCount = (presets?.length || 0) - 1;
  const growCount = TOP_EVENTS_GROWS_MAP.length - 1;
  let growNumber =
    topEventsCount > growCount - 1 ? growCount - 1 : topEventsCount;
  let growsMap = TOP_EVENTS_GROWS_MAP[growNumber];
  const handleLoadIconClick = () => {
    SET_IS_TOP_EVENTS_LOAD_DISABLED(false);
    setContentVisible();
  };

  const onItemClick = ({ title, eventId, tournamentId }) =>
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_TOP_EVENT_OPEN,
      attributes: {
        title,
        ...(eventId && { event_id: eventId }),
        ...(tournamentId && { top_id: tournamentId })
      }
    });

  const { eventsWrapperClass = '' } = classNames;

  if (isLoaded && !topEventsLoading && !presets?.length) {
    return null;
  }

  return (
    <Box className={styles.container} data-role="top-events-menu">
      <Box
        align="center"
        padding="s"
        className={styles.header}
        data-role="top-events-header"
      >
        <AText
          color="top_events_txt"
          breed="BU"
          size="xl"
          className={styles.headerText}
        >
          {t('sportsbook.topEvents.header')}
        </AText>
      </Box>
      <Box
        data-role="top-events-container"
        flexGrow={1}
        className={clsx(styles.eventsWrapper, eventsWrapperClass)}
      >
        {showSkelet && (
          <Skelet
            showLoadIcon={showLoadIcon}
            handleLoadIconClick={handleLoadIconClick}
          />
        )}
        {showContent &&
          presets?.length > 0 &&
          presets.map((presetData, i) => {
            const {
              events = [],
              tournaments,
              icon,
              presetId,
              translation,
              presetName,
              desktop = {},
              _id
            } = presetData;
            const { translationKey } = desktop;

            const growIndex = i < growCount - 1 ? i : i % growCount;

            growNumber =
              i - Math.trunc(topEventsCount / growCount) * growCount < 0
                ? growCount - 1
                : topEventsCount % growCount;

            growsMap = TOP_EVENTS_GROWS_MAP[growNumber];

            return (
              <Fragment key={`${presetId}_${_id}`}>
                {events.length === 1 && !tournaments.length ? (
                  <EventLink
                    growsMap={growsMap}
                    growIndex={growIndex}
                    classNames={itemClassNames}
                    isShowImages={isShowImages}
                    event={events[0]}
                    icon={icon}
                    presetId={presetId}
                    translation={translation}
                    onClick={() =>
                      onItemClick({
                        title: t(translationKey),
                        eventId: events[0].eventId
                      })
                    }
                  />
                ) : (
                  <TournamentLink
                    growsMap={growsMap}
                    growIndex={growIndex}
                    classNames={itemClassNames}
                    isShowImages={isShowImages}
                    icon={icon}
                    presetId={presetId}
                    translation={translation}
                    onClick={() =>
                      onItemClick({
                        title: t(translationKey),
                        tournamentId: presetName
                      })
                    }
                  />
                )}
              </Fragment>
            );
          })}
      </Box>
    </Box>
  );
};
