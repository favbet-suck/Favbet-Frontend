import { memo, useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedNavLink } from '@namespace/i18n';
import { SportIcon } from '@namespace/icons2';
import { SPORT_IDS } from '@namespace/sports';

import styles from './index.module.css';

const SportItem = ({ sport = {}, basePath, isActive = false }) => {
  const { sportId, sportSlug, sportName } = sport;
  const { cyberSport: cyberSportAllLink } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();
  const path =
    sportId !== SPORT_IDS.CYBERSPORT
      ? `${basePath}/${sportSlug}`
      : `${cyberSportAllLink}/`;

  const handleClick = useCallback(() => {
    if (!isActive) {
      logAmplitude({
        actionName: LOG_ACTIONS.SPORTS_BOOK_SPORT_OPEN,
        attributes: {
          sport_name: sportName,
          sport_id: sportId,
          entry_point: 'sports_list'
        },
        isMatchPath: true
      });
    }
  }, [isActive, logAmplitude]);

  return (
    <LocalizedNavLink
      to={path}
      className={styles.item}
      activeClassName={styles.active}
      isActive={() => isActive}
      onClick={handleClick}
      data-role={`sport-id-${sportId}`}
    >
      <SportIcon
        className={styles.icon}
        data-role={`sport-item-icon-${sportId}`}
        sportId={sportId}
        size="m"
      />
      <Box flexGrow={1}>
        <AText breed="R" size="m">
          {sportName}
        </AText>
      </Box>
    </LocalizedNavLink>
  );
};

export default memo(SportItem);
