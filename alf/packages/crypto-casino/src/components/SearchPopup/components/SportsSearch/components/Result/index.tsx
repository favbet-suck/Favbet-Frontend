import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { SearchApiResponse } from '@namespace/sports/src/components/SportsBookSearch/hooks/api/search';
import { EventItem } from './components/EventItem';

import styles from './index.module.css';

export const Result = ({
  searchQuery,
  searchResults,
  onClose
}: {
  searchQuery: string;
  searchResults: SearchApiResponse['events'];
  onClose: () => void;
}) => {
  const { t } = useI18n();
  const { liveSportAll, preMatchLobby } = useGeneralRoutes();
  const results = useMemo(
    () => searchResults.filter((result) => result.events.length > 0),
    [searchResults]
  );

  return (
    <Box className={styles.resultsContainer}>
      {results.map((result) => (
        <Box key={result.serviceId} direction="column" gap="m">
          {result.serviceId === 1 ? (
            <Box className={styles.titleBadge}>
              <AText breed="B" size="m" className={styles.liveTitle}>
                {t('sportsbooksearch.livetitle')}
              </AText>
              <LocalizedLink
                to={liveSportAll}
                className={styles.link}
                onClick={onClose}
              >
                <AText breed="BU" size="s" uppercase={true}>
                  {t('sportsbooksearch.searchPopup.viewAllLive')}
                </AText>
              </LocalizedLink>
            </Box>
          ) : (
            <Box className={styles.titleBadge}>
              <AText breed="B" size="m" className={styles.prebetTitle}>
                {t('sportsbooksearch.prebettitle')}
              </AText>
              <LocalizedLink
                to={preMatchLobby}
                className={styles.link}
                onClick={onClose}
              >
                <AText breed="BU" size="s" uppercase={true}>
                  {t('sportsbooksearch.searchPopup.viewAllPrematch')}
                </AText>
              </LocalizedLink>
            </Box>
          )}
          <Box direction="row" gap="s" wrap={true}>
            {result.events.map((event) => (
              <EventItem
                key={event.eventId}
                event={event}
                searchQuery={searchQuery}
                onClick={onClose}
              />
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
};
