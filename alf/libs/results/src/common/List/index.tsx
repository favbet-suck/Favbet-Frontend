import { AText, Box } from '@alf/uikit';
import { SportIcon, SportIconId } from '@namespace/icons2';
import { SportEventItem } from '../../store/types';
import ResultsDetails from './components/ResultsDetails';

import styles from './index.module.css';

type ListProps = {
  events: SportEventItem[];
  shouldShowSport: boolean;
  isShowCategoryName: boolean;
  listClassNames?: {
    column1Class?: string;
    column2Class?: string;
    eventDetailsClass?: string;
    wrapperClass?: string;
  };
};

export const List = ({
  events,
  shouldShowSport = false,
  isShowCategoryName = false,
  listClassNames = {}
}: ListProps) => {
  const {
    column1Class = '',
    column2Class = '',
    eventDetailsClass = '',
    wrapperClass = ''
  } = listClassNames;

  return (
    <Box
      data-role="results-event-list-of-results"
      direction="column"
      className={`${styles.scrollWrapper} ${wrapperClass}`}
    >
      {events.map((eventData) => {
        const {
          eventName,
          sportName,
          eventId,
          sportId,
          tournamentTitle,
          eventDt,
          categoryName,
          eventStatusDescName
        } = eventData;

        return (
          <Box
            data-role="results-event"
            className={styles.eventResult}
            key={`${events.length}${eventId}-${sportId}`}
          >
            <Box className={styles.eventInfo}>
              <Box
                align="center"
                className={`${styles.column} ${styles.column1} ${column1Class}`}
              >
                <AText
                  data-role="results-event-date"
                  className={styles.eventResultDateText}
                  breed="B"
                  color="line_txt_1"
                >
                  {eventDt}
                </AText>
              </Box>
              {shouldShowSport && (
                <Box
                  className={`${styles.column} ${styles.column2} ${column2Class}`}
                >
                  <Box align="center" className={styles.sport}>
                    <SportIcon
                      data-role={`results-sport-icon-${sportId}`}
                      sportId={sportId.toString() as SportIconId}
                      size="s"
                      className={styles.sportIcon}
                    />
                    <AText
                      data-role="results-sport-name"
                      breed="BU"
                      color="line_txt_1"
                      size="m"
                      className={styles.sportName}
                    >
                      {sportName}
                    </AText>
                  </Box>
                </Box>
              )}
            </Box>
            <Box
              padding="s"
              direction="column"
              justify="center"
              className={`${styles.eventDetails} ${eventDetailsClass}`}
            >
              <Box align="start">
                <AText
                  data-role="results-category-name"
                  breed="B"
                  size="s"
                  color="line_txt_1"
                >
                  {isShowCategoryName
                    ? `${categoryName} ${tournamentTitle}`
                    : tournamentTitle}
                </AText>
              </Box>
              <Box
                data-role="results-event-name"
                className={styles.eventName}
                direction="column"
              >
                <AText breed="R" size="s" color="line_txt_1">
                  {eventName}
                </AText>
                <AText breed="R" size="s" color="line_txt_1">
                  {eventStatusDescName}
                </AText>
              </Box>
              <ResultsDetails eventData={eventData} />
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};
